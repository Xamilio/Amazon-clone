
import "./ui/SiteButton.css";

const ButtonTypes = {
    primary: "primary",
    secondary: "secondary",
    danger: "danger",
    disabled: "disabled",
} as const;

type ButtonTypes = typeof ButtonTypes[keyof typeof ButtonTypes];

function SiteButton(
    {buttonType, title, action}:
    {
        buttonType?: ButtonTypes, 
        title: string,
        action?: ()=>void,
    }
) {
    buttonType ??= ButtonTypes.primary;

    return <button 
                className={"site-button site-button-" + buttonType}
                onClick={() => {if(action)action();}}>
        {title}
    </button>;
}

export {ButtonTypes, SiteButton}