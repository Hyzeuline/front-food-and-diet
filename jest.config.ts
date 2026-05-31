module.exports = {
  preset: "jest-expo",
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|nativewind|react-native-css-interop|lottie-react-native|expo-router|@react-navigation/.*)",
  ],
  reporters: ["default", "jest-junit"],
};
