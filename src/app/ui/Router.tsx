import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "../../pages/about/About";
import Auth from "../../pages/auth/Auth";
import Contact from "../../pages/contact/Contact";
import Home from "../../pages/home/Home";
import NotFound from "../../pages/not_found/NotFound";
import Profile from "../../pages/profile/Profile";
import Section from "../../pages/section/Section";
import Layout from "../../widgets/layout/Layout";
import type IToast from "../../features/toast/model/IToast";
import Cart from "../../pages/cart/Cart";
import Product from "../../pages/product/Product";

export default function Router(
    {toastQueue, setToastQueue}:
    {toastQueue:IToast[], setToastQueue:React.Dispatch<React.SetStateAction<IToast[]>>}
) {
    return <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout toastQueue={toastQueue}  setToastQueue={setToastQueue} />}>
          <Route index                element={<Home    />} />
          <Route path="about"         element={<About   />} />
          <Route path="auth"          element={<Auth    />} />
          <Route path="cart"          element={<Cart    />} />
          <Route path="contact"       element={<Contact />} />
          <Route path="product/:slug" element={<Product />} />
          <Route path="profile"       element={<Profile />} />
          <Route path="section/:slug/:page?" element={<Section />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>;
}
