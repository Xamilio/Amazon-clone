import { useContext } from "react";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import AppContext from "../../features/context/model/lib/AppContext";


export default function About() {
    const {addToast} = useContext(AppContext);

    const onPrimaryClick = () =>{
        
     addToast({
       message: "Default toast" + Math.random(),
      
    });
    };

     const onSecondaryClick = () => {
        addToast({
            message: "Long toast " + Math.random(),
            interval: 10,
        });
    };

      const onDangerClick = () => {
        addToast({
            message: "Urgent toast " + Math.random(),
            isUrgent:true,
        });
    };



    return <>
    <h1>ITSTEP University</h1>
    <SiteButton action={onPrimaryClick} buttonType={ButtonTypes.primary} title="Primary" />
    <SiteButton action={onSecondaryClick} buttonType={ButtonTypes.secondary} title="Secondary" />
    <SiteButton action={onDangerClick} buttonType={ButtonTypes.danger} title="Danger" />
    <SiteButton buttonType={ButtonTypes.disabled} title="Disabled" />
    </>;
}