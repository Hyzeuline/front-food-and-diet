export const ui = {
  screen: "flex-grow px-8 py-6",
  container: "flex-1 items-center justify-center gap-[30px]",
  containerForm: "self-stretch items-start justify-start gap-4",
  h1: "text-center text-3xl font-quicksand-bold text-textMain",
  h2: "text-2xl font-quicksand-bold text-textMain ml-6",
  h3: "text-xl font-quicksand-bold text-textMain",
  errorMessage: "text-textError ml-6",
  containerButton: "justify-center items-center gap-[20px]",
  button:
    "justify-center items-center rounded-[10px] border-2 border-black p-4 w-64",
  buttonLabel: "font-quicksand-bold text-textMain text-2xl text-center",
  inputAuth: "px-6 py-4 rounded-full bg-inputBg outline-none w-full",
  togglebutton: "absolute right-4 top-1/2 -translate-y-1/2",
  headerButton: "flex-row justify-between items-center",
  homePageButton: "w-80 h-40 gap-4",
};

export const loader = {
  width: 300,
  height: 300,
};

export const shadows = {
  bottomRight: {
    shadowColor: "#000",
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
};
