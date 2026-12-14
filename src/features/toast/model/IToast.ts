export default interface IToast {
    id?: number,
    message: string,
    interval?: number,
    isUrgent?: boolean,
    onClick?: () => void,
}
