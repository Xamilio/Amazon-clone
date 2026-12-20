import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";
import type ICategory from "../../entities/category/model/ICategory";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";
import CategoryApi from "../../entities/category/model/api/CategoryApi";

export default function Section() {
    const { slug, page } = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const navTimeoutRef = useRef<number | null>(null);

    const scrollSections = (direction: "left" | "right") => {
        if (!scrollerRef.current) return;
        const step = scrollerRef.current.clientWidth * 0.6;
        scrollerRef.current.scrollBy({
            left: direction === "left" ? -step : step,
            behavior: "smooth",
        });
    };

    const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

        if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
        navTimeoutRef.current = window.setTimeout(() => {
            navigate(`/section/${href}`);
        }, 350);
    };

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);

        return () => {
            if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        if (slug) {
            setLoading(true);
            SectionApi
                .getBySlug(slug, Number(page || 1))
                .then(setSection)
                .catch(_ => {
                    setSection(undefined);
                })
                .finally(() => setLoading(false));
        }
        else {
            setSection(undefined);
            setLoading(false);
        }
    }, [slug, page]);

    return <>
        {isLoading ? <p>Loading...</p>
            : !section ? <p>Not Found</p>
                : <div>
                    <div className="page-container">
                        <div className="left-block-container">
                            <h1>{section.title}</h1>
                            <h3>{section.description}</h3>
                        </div>
                        <div className="right-block-container">
                            <div className="other-sections-wrapper">
                                <button
                                    type="button"
                                    className="scroll-btn scroll-btn-left"
                                    onClick={() => scrollSections("left")}
                                >
                                    &#8249;
                                </button>

                                <div className="other-sections-scroller" ref={scrollerRef}>
                                    <div className="other-sections">
                                        {categories
                                            .reduce((acc: ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                                            .filter(item => item.href != slug)
                                            .map(item => <Link
                                                key={item.id}
                                                className="other-section"
                                                to={`/section/${item.href}`}
                                                onClick={(e) => handleSectionClick(e, item.href)}
                                            >
                                                <img src={item.imageUrl} />
                                                <p>{item.subtitle}</p>
                                            </Link>)}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="scroll-btn scroll-btn-right"
                                    onClick={() => scrollSections("right")}>
                                    &#8250;
                                </button>
                            </div>

                            <div className="products-container">
                                {section.products.map(p => <ProductCard key={p.id} product={p} />)}
                            </div>

                            {section.pagination && <div className="products-paginator">
                                {Array.from({ length: section.pagination.totalPages }, (_, i) =>
                                    <Link key={i} to={`/section/${slug}/${i + 1}`}>{i + 1}</Link>
                                )}
                            </div>}
                        </div>
                    </div>
                </div>}
    </>;
}
