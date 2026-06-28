export const ui = {
  common: {
    screen: "flex-grow px-8 py-6",
    container: "flex-1 items-center justify-center gap-[30px]",
    containerForm: "self-stretch items-start justify-start gap-4",
    h1: "text-center text-3xl font-quicksand-bold text-textMain",
    h2: "text-2xl font-quicksand-bold text-textMain ml-6",
    h3: "text-xl font-quicksand-bold text-textMain",
    h4: "text-lg font-quicksand text-textMain",
    errorMessage: "text-textError ml-6",
    containerButton: "justify-center items-center gap-5",
    button: "justify-center items-center rounded-[10px] p-4",
    buttonLabel: "font-quicksand-bold text-textMain text-2xl text-center",
    updateButton: "bg-buttonBgBlue w-full h-[60px]",
    modal: "bg-white rounded-2xl p-6 gap-6 w-full",
    modalBackdrop: "flex-1 justify-center items-center px-6 bg-black/80",
    containerModalButton: "flex-row justify-center items-center gap-5",
    modalButtonLabel: "font-quicksand-bold text-textMain text-xl text-center",
    modalButtonConfirm: "bg-buttonBgGreen flex-1",
    modalButtonCancel: "bg-buttonBgRedLight flex-1",
  },
  user: {
    inputAuth: "px-6 py-4 rounded-full bg-inputBg outline-none w-full",
    togglebutton: "absolute right-4 top-1/2 -translate-y-1/2",
  },
  profil: {
    profilWrapper: "gap-[30px]",
    profilContent: "gap-[50px]",
    deleteButton:
      "bg-buttonBgRedLight border-2 border-textError w-full h-[60px]",
    deleteLabelButton:
      "text-textError text-2xl justify-center font-quicksand-bold text-center",
  },
  home: {
    homePageButton: "w-80 h-40 gap-4",
    headerButton: "flex-row justify-between items-center",
  },
  filter: {
    filterSection: "self-stretch gap-3",
    filterLabel: "text-2xl font-quicksand-bold text-textMain",
    filterButton:
      "flex-row items-center justify-between rounded-lg px-4 h-14 gap-5 bg-inputBg w-full border border-black",
    dropDown:
      "absolute top-14 left-0 w-full bg-white rounded-lg border border-gray-200 shadow-md z-10",
    dropDownItem: "flex-row items-center gap-3 px-4 py-3",
    dropDownOption: "px-4 py-3",
    badgeWrapper: "flex-row items-center gap-2 mr-2",
    badgeBg:
      "bg-buttonBgGreen rounded-full w-8 h-8 items-center justify-center",
    badge: "text-textMain text-sm font-quicksand-bold",
  },
  menus: {
    wrapper: "flex-1 bg-white gap-2 m-2",
    header: "bg-background items-center pb-6 pt-8 px-4 rounded-[20px] gap-2",
    headerButtons: "flex-row justify-center items-stretch gap-4 mt-4 w-full",
    filterBtn: "bg-buttonBgPurple flex-1 flex-row-reverse py-2",
    filterBtnLabel: "font-quicksand-bold text-center text-lg",
    generateBtn:
      "bg-white border-2 border-black flex-row-reverse gap-2 flex-1 py-2",
    dateList: "border-2 border-background rounded-[20px] p-2 flex-row",
    dateItem: "flex-1 h-[42px] rounded-full justify-center items-center",
    dateItemDay: "text-sm font-quicksand text-textMain",
    dateItemNumber: "text-xl font-quicksand-bold text-textMain",
    cardTitle: "text-2xl font-quicksand-bold text-textMain",
    card: "bg-white border-2 border-background rounded-[20px] p-4 gap-3 w-full",
    cardHeader: "flex-row items-center gap-4",
    cardIconCircle: "w-12 h-12 rounded-full justify-center items-center",
    cardContent: "flex-row justify-between items-center",
    cardDishes: "flex-1 gap-2",
    cardDishItem: "flex-row items-start gap-2",
    cardBullet: "text-textMain mt-0.5",
    cardDishText: "text-textMain text-xl flex-1",
    cardImage:
      "w-36 h-36 rounded-full bg-white ml-4 overflow-hidden self-center",
    addToJournalBtn: "bg-buttonBgGreen self-center",
    addToJournalBtnLabel:
      "font-quicksand-bold text-textMain text-base text-center",
  },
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
