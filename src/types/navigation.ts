export type TabParamList = {
  Home: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  BottomTabs: {
    screen?: keyof TabParamList;
    params?: any;
  } | undefined;
  EditProfile: undefined;
};