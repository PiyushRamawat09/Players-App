import React, { Component } from "react";
import {
  Text,
  RefreshControl,
  BackHandler,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  FlatList,
  ScrollView,
  RadioButton,
  Button,
  TextInput,
} from "react-native";
import {
  config,
  msgProvider,
  localStorage,
  apifuntion,
  msgText,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  localimag,
  notification,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Footer from "../Provider/Footer";
import LinearGradient from "react-native-linear-gradient";
import HideWithKeyboard from "react-native-hide-with-keyboard";

export default class T_ViewAllRecentProposal extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      club_arr: "",
      club_arr1: "",
      refresh: false,
      search_name: "",
      user_id: "",
      isFilter: false,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
    localStorage.removeItem("playerClubFilter");
  }

  async componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        this.getClubs(1);
      }
    );

    this.getClubs(0);
  }
  handleBackPress = () => {
    return true;
  };

  getClubs = async (page) => {
    //     let filter_arr=await localStorage.getItemObject('playerClubFilter')
    // consolepro.consolelog('filter_arr',filter_arr)
    // if(filter_arr!=null){
    //     this.setState({ club_arr: filter_arr ,club_arr1:filter_arr})
    // }
    // else{

    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      "get_all_clubs.php?user_id=" +
      user_id_get +
      "&club_name=" +
      "";
    // let url = config.baseURL + "get_all_clubs.php?user_id=" + user_id_get ;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.club_arr;
          if (data != "NA") {
            this.setState({ club_arr: data, club_arr1: data });
          } else {
            this.setState({ club_arr: "NA", club_arr1: "NA" });
          }
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false
            );
            return false;
          }, 300);
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };

  _onRefresh = async () => {
    localStorage.removeItem("playerClubFilter");
    this.setState({ refresh: true });
    this.setState({ search_name: "" });
    setTimeout(() => {
      this.getClubs(1);
    }, 500);
  };

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
        }}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />

          <View
            style={{
              backgroundColor: Colors.theme_color,
              height: (mobileH * 9) / 100,
              flexDirection: "row",
              alignItems: "center",
              // marginTop:mobileH*2/100,ß
              width: mobileW,
            }}
          >
            <View
              style={{
                width: (mobileW * 85) / 100,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                  paddingLeft: (mobileW * 16) / 100,
                }}
              >
                {Lang_chg.Clubs[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              style={{
                width: (mobileW * 14) / 100,
                height: (mobileW * 9) / 100,
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={() => this.props.navigation.navigate("PlayerClubFilter")}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.filter1}
              ></Image>
            </TouchableOpacity>
          </View>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              //  height: mobileH,
              alignItems: "center",
              paddingBottom: (mobileH * 20) / 100,
              // paddingBottom: mobileH * 7 / 100,
              // borderTopRightRadius: mobileW * 3 / 100,
              // borderTopLeftRadius: mobileW * 3 / 100,
              backgroundColor: Colors.whiteColor,
            }}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={this.state.refresh}
                onRefresh={this._onRefresh}
                tintColor={Colors.theme_color}
                colors={[Colors.theme_color]}
              />
            }
          >
            {this.state.project_arr.map((data) => {
              return (
                <LinearGradient
                  colors={["#E2EDD3", Colors.whiteColor]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{
                    backgroundColor: Colors.whiteColor,
                    elevation: Font.elevation,
                    shadowColor: "#000",
                    shadowOffset: { width: 1, height: 1 },
                    shadowOpacity: 0.1,
                    shadowRadius: 5,
                    paddingVertical: (mobileH * 2) / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    borderWidth: 1,
                    borderColor: Colors.lightGreen1,
                    borderRadius: (mobileW * 1.5) / 100,
                  }}
                >
                  <View
                    style={{ width: (mobileW * 80) / 100, alignSelf: "center" }}
                  >
                    <View
                      style={{
                        width: (mobileW * 80) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.greentabbottom,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {data.position_name}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 1) / 100,
                    }}
                  >
                    <View style={{ width: (mobileW * 6) / 100 }}>
                      <Image
                        source={localimag.calanderGray}
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                      ></Image>
                    </View>
                    <View style={{ width: (mobileW * 60) / 100 }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.Grey1,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {data.from_date_get} to {data.to_date_get}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 1) / 100,
                    }}
                  >
                    <View style={{ width: (mobileW * 6) / 100 }}>
                      <Image
                        source={localimag.soccer_playerGray}
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                      ></Image>
                    </View>
                    <View style={{ width: (mobileW * 60) / 100 }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.Grey1,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {data.age} Y/O
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 1) / 100,
                    }}
                  >
                    <Text
                      numberOfLines={2}
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontMedium,
                        color: Colors.Grey1,
                        marginTop: (mobileH * 0.5) / 100,
                      }}
                    >
                      {data.project_description}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 4) / 100,
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 50) / 100,
                        alignSelf: "center",
                      }}
                    >
                      {data.player_requested_arr != "NA" && (
                        <FlatList
                          data={data.player_requested_arr}
                          horizontal={true}
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={{
                            paddingRight: (mobileW * 4) / 100,
                          }}
                          renderItem={({ item, index }) => (
                            <View style={{}}>
                              {/* -----------Images---------- */}
                              <View
                                style={{
                                  flexDirection: "row",
                                  alignSelf: "center",
                                  alignItems: "center",
                                  width: (mobileW * 5) / 100,
                                }}
                              >
                                {index == 2 ? (
                                  <ImageBackground
                                    imageStyle={{
                                      borderRadius: (mobileW * 4) / 100,
                                      backgroundColor: Colors.black_color,
                                      opacity: 0.5,
                                    }}
                                    style={{
                                      width: (mobileW * 8) / 100,
                                      height: (mobileW * 8) / 100,
                                    }}
                                    source={item.img}
                                  >
                                    <Text
                                      style={{
                                        fontFamily: Font.FontMedium,
                                        fontSize: (mobileW * 4.5) / 100,
                                        color: Colors.whiteColor,
                                        textAlign: "center",
                                        marginTop: (mobileW * 1) / 100,
                                      }}
                                    >
                                      +3
                                    </Text>
                                  </ImageBackground>
                                ) : (
                                  <Image
                                    style={{
                                      width: (mobileW * 8) / 100,
                                      height: (mobileW * 8) / 100,
                                      borderRadius: (mobileW * 4) / 100,
                                    }}
                                    source={item.img}
                                  ></Image>
                                )}
                                {/* ----------------- */}
                              </View>
                            </View>
                          )}
                        />
                      )}
                    </View>
                    <TouchableOpacity
                      style={{
                        width: (mobileW * 30) / 100,
                        marginTop: (mobileW * 1) / 100,
                      }}
                      //onPress={() => this.props.navigation.navigate('T_ProposalsDetail')}
                      activeOpacity={0.7}
                    >
                      <LinearGradient
                        style={{
                          paddingVertical: (mobileH * 0.8) / 100,
                          alignSelf: "flex-end",
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 25) / 100,
                        }}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 2.8) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.whiteColor,
                            textAlign: "center",
                          }}
                        >
                          {Lang_chg.viewProfiles[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </LinearGradient>
              );
            })}
          </KeyboardAwareScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          <Footer
            activepage="Club"
            usertype={1}
            footerpage={[
              {
                fname: "Home",
                name: "PlayerHome",
                image: localimag.homeinactive_icon,
                activeimage: localimag.homeactive_icon,
              },
              {
                fname: "Clubs",
                name: "Club",
                image: localimag.clubinactive_icon,
                activeimage: localimag.clubactive_icon,
              },
              {
                fname: "Recruiters",
                name: "Recruiters",
                image: localimag.Recruitersinactive_icon,
                activeimage: localimag.Recruitersactive_icon,
              },
              {
                fname: "Proposals",
                name: "Proposals",
                image: localimag.proposalinactive_icon,
                activeimage: localimag.propasolactive_icon,
              },
              {
                fname: "Profile",
                name: "PlayerProfile",
                image: localimag.profileinactive_icon,
                activeimage: localimag.profileactive_icon,
              },
            ]}
            navigation={this.props.navigation}
            imagestyle1={{
              width: (mobileW * 5) / 100,
              height: (mobileW * 5) / 100,
              backgroundColor: Colors.whiteColor,
              countcolor: "red",
              countbackground: "red",
            }}
            count_inbox={true}
          />
        </HideWithKeyboard>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 1.5) / 100,
    height: (mobileH * 5.7) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
    height: (mobileH * 5.7) / 100,
  },

  Image: {
    height: (mobileW * 40) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },
  iconStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
  },
  textHadingStyle: {
    width: (mobileW * 90) / 100,
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },

  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
  },

  SearchView: {
    marginTop: (mobileH * 3.5) / 100,
    // marginBottom: mobileH * 1.2 / 100,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: (mobileH * 6.5) / 100,
    borderRadius: (mobileW * 7) / 100,
    borderColor: Colors.Grey2,
    borderWidth: (mobileW * 0.1) / 100,
    backgroundColor: Colors.whiteColor,
  },
  BottomLine: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 1) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
});
