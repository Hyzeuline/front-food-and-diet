import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";

interface TToastProps {
  type: "success" | "error";
  message: string;
  bg: string;
  textColor: string;
}

type TToastConfig = {
  props: { bg: string; textColor: string };
};

export const showToast = ({ type, message, bg, textColor }: TToastProps) => {
  Toast.show({
    type,
    text1: message,
    position: "top",
    visibilityTime: 4000,
    props: { bg, textColor },
  });
};

const CustomToast = (
  Component: typeof BaseToast,
  { props, ...rest }: React.ComponentProps<typeof BaseToast> & TToastConfig,
) => (
  <Component
    {...rest}
    text1NumberOfLines={0}
    style={{ borderLeftColor: props.bg, backgroundColor: props.bg }}
    text1Style={{ color: props.textColor }}
  />
);

export const toastConfig = {
  success: (p: React.ComponentProps<typeof BaseToast> & TToastConfig) =>
    CustomToast(BaseToast, p),
  error: (p: React.ComponentProps<typeof ErrorToast> & TToastConfig) =>
    CustomToast(ErrorToast, p),
};
