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
    modal: "rounded-2xl p-6 gap-6 w-full",
    modalBackdrop: "flex-1 justify-center items-center px-6 bg-black/80",
    containerModalButton: "flex-row justify-center items-center gap-5",
    modalButtonLabel: "font-quicksand-bold text-textMain text-xl text-center",
    modalButtonConfirm: "bg-buttonBgGreen flex-1",
    modalButtonCancel: "bg-buttonBgRedLight flex-1",
    card: "bg-white border-2 border-background rounded-[20px] p-4 gap-3 w-full",
    cardHeader: "flex-row items-center gap-4",
    cardIconCircle: "w-12 h-12 rounded-full justify-center items-center",
    cardContent: "flex-row justify-between items-center",
    cardDishText: "text-textMain text-xl flex-1",
    listScroll: "flex-1 bg-white",
    listScrollContent: "gap-4",
    listGroup: "gap-2 bg-white",
  },
  user: {
    inputAuth: "px-6 py-4 rounded-full bg-inputBg outline-none w-full",
    togglebutton: "absolute right-4 top-1/2 -translate-y-1/2",
  },
  profil: {
    profilWrapper: "flex-1 gap-[30px]",
    profilContent: "flex-1 gap-[50px]",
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
    dropdownLabel: "text-lg font-quicksand-bold text-textMain flex-1",
    dropdownItemActive: "bg-buttonBgGreen",
    dropdownItemInactive: "bg-buttonBgWhite",
    dropdownItemLabel: "text-xl font-quicksand-bold text-textMain flex-1",
    dropdownItemLabelActive: "text-white",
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
    cardDishes: "flex-1 gap-2",
    cardDishItem: "flex-row items-start gap-2",
    cardBullet: "text-textMain mt-0.5",
    cardImage:
      "w-36 h-36 rounded-full bg-white ml-4 overflow-hidden self-center",
    addToDiaryBtn: "bg-buttonBgGreen self-center flex-row items-center gap-2 py-2",
    addToDiaryBtnLabel:
      "font-quicksand-bold text-textMain text-base text-center",
  },
  diary: {
    header: "bg-background items-center pb-6 pt-8 px-6 rounded-[20px] gap-4",
    headerSubtitle: "text-center",
    emptyStateContainer: "flex-1 justify-center",
    emptyStateWrapper: "p-4",
    emptyStateText: "text-center text-gray-500",
    formSection: "self-stretch gap-2",
    formError: "text-textError font-quicksand-bold text-center",
    descriptionInput:
      "px-4 py-3 rounded-lg bg-inputBg border border-black w-full min-h-40 text-lg font-quicksand text-textMain",
    photoSubtitle: "font-quicksand text-gray-500 text-sm",
    photoChooser:
      "border-2 border-dashed border-gray-400 rounded-lg items-center p-4 gap-3",
    photoChooserText: "font-quicksand text-gray-500 text-center",
    photoSourceRow: "flex-row gap-3 w-full",
    photoSourceBtn:
      "flex-1 flex-row items-center justify-center gap-2 rounded-lg border border-black bg-buttonBgWhite py-2",
    photoSourceBtnLabel: "font-quicksand-bold text-textMain text-base",
    photoThumbRow: "flex-row flex-wrap gap-3 items-center",
    photoThumbWrapper: "w-20 h-20",
    photoThumb: "w-full h-full rounded-lg overflow-hidden",
    photoThumbImage: "w-full h-full",
    photoRemoveBadge: "absolute -top-2 -right-2 bg-white rounded-full",
    photoAddTile:
      "w-20 h-20 rounded-lg border-2 border-dashed border-gray-400 items-center justify-center",
    cardActions: "flex-row items-center gap-2 ml-auto",
    actionCircle: "w-10 h-10 rounded-full justify-center items-center",
    editCircle: "bg-background",
    deleteCircle: "bg-buttonBgRedLight",
    analysisBtn:
      "flex-row items-center gap-2 self-start bg-buttonBgPurple rounded-[10px] px-3 py-2",
    analysisBtnLabel: "font-quicksand-bold text-base",
    sheetBackdrop: "flex-1 justify-end bg-black/50",
    sheetPanel: "bg-buttonBgPurple rounded-t-3xl p-6 pb-12 gap-4 max-h-[80%]",
    sheetHeader: "flex-row items-center justify-between gap-2",
    sheetTitle: "text-2xl font-quicksand-bold text-textMain flex-1",
    sheetText: "font-quicksand-bold text-textAnalyse text-lg leading-7",
    sheetContent: "gap-3",
    sheetBulletRow: "flex-row gap-2",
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
