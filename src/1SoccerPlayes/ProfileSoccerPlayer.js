import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  BackHandler,
  Alert,
  TextInput,
  ImageBackground,
} from "react-native";
import {
  Colors,
  mobileH,
  mobileW,
  localimag,
  Lang_chg,
  config,
  Font,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";
import Footer from "../Provider/Footer";
export default class ProfileScoccerPlayer extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      toogleBtnStatus: 1,
      profileVideo: [
        {
          id: 0,
          title: Lang_chg.KoloMuaniText,
          image: localimag.StepHeaderImage,
          description: Lang_chg.TheFranceForwordText,
        },
        {
          id: 1,
          title: Lang_chg.KoloMuaniText,
          image: localimag.StepHeaderImage,
          description: Lang_chg.TheFranceForwordText,
        },
        {
          id: 3,
          title: Lang_chg.KoloMuaniText,
          image: localimag.StepHeaderImage,
          description: Lang_chg.TheFranceForwordText,
        },
      ],
    };
  }

  componentDidMount() {}

  render() {
    return (
      <View
        style={{
          flex: 1,
        }}
      >
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <KeyboardAwareScrollView
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: Colors.whiteColor,
              paddingBottom: (mobileH * 15) / 100,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View>
              <ImageBackground
                style={{
                  width: mobileW,
                  height: (mobileH * 55) / 100,
                }}
                source={localimag.userimage}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    alignSelf: "center",
                    width: (mobileW * 90) / 100,
                    marginTop: (mobileH * 32) / 100,
                  }}
                >
                  <View style={{}}>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontSize: (mobileW * 6) / 100,
                        // marginLeft:mobileW*3/100,
                        fontFamily: Font.FontSemiBold,
                      }}
                    >
                      Alex James, 20
                    </Text>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontSize: (mobileW * 5.2) / 100,
                        // marginLeft:mobileW*3/100,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      GoalKeeper
                    </Text>
                  </View>
                  <Image
                    style={{
                      width: (mobileW * 15) / 100,
                      height: (mobileW * 15) / 100,
                      borderRadius: (mobileW * 10) / 100,
                    }}
                    source={localimag.profile_goalkeeper_icon}
                  ></Image>
                </View>
                <Image
                  style={{
                    width: (mobileW * 11) / 100,
                    height: (mobileW * 11) / 100,
                    marginLeft: (mobileW * 5) / 100,
                  }}
                  source={localimag.profile_goalkeeper_icon}
                ></Image>
                <View
                  style={{
                    width: (mobileW * 45) / 100,
                    paddingVertical: (mobileH * 1.2) / 100,
                    backgroundColor: "#8ec448",
                    borderRadius: (mobileW * 14) / 100,
                    justifyContent: "center",
                    marginLeft: (mobileW * 3.4) / 100,
                    marginTop: (mobileH * 2) / 100,
                  }}
                >
                  <Text
                    style={{ textAlign: "center", color: Colors.whiteColor }}
                  >
                    {Lang_chg.OpentoNewOpportunity[config.language]}
                  </Text>
                </View>
              </ImageBackground>
              <View
                style={{
                  alignItems: "center",
                  flexDirection: "row",
                  width: mobileW,
                  alignSelf: "center",
                  justifyContent: "space-between",
                  elevation: 3,
                  backgroundColor: Colors.whiteColor,
                  height: (mobileH * 6) / 100,

                  // alignItems:'center'
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    this.setState({ toogleBtnStatus: 1 });
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      paddingTop: (mobileH * 2.5) / 100,
                    }}
                  >
                    <Text
                      style={{
                        top: (mobileH * 0.5) / 100,
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        alignSelf: "center",
                      }}
                    >
                      {Lang_chg.Profile[config.language]}
                    </Text>
                    <View
                      style={{
                        justifyContent: "center",
                        paddingTop: (mobileH * 2.5) / 100,
                      }}
                    >
                      <View
                        style={{
                          height: (mobileH * 0.5) / 100,
                          width: (mobileW * 30) / 100,
                          marginBottom: (mobileW * 2.5) / 100,
                          backgroundColor:
                            this.state.toogleBtnStatus == 1
                              ? Colors.ButtonGreen
                              : Colors.whiteColor,
                        }}
                      ></View>
                    </View>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    this.setState({ toogleBtnStatus: 2 });
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      paddingTop: (mobileH * 2.5) / 100,
                    }}
                  >
                    <Text
                      style={{
                        top: (mobileH * 0.5) / 100,
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        alignSelf: "center",
                      }}
                    >
                      {Lang_chg.NewsVideo[config.language]}
                    </Text>
                    <View
                      style={{
                        justifyContent: "center",
                        paddingTop: (mobileH * 2.5) / 100,
                      }}
                    >
                      <View
                        style={{
                          height: (mobileH * 0.5) / 100,
                          width: (mobileW * 30) / 100,
                          marginBottom: (mobileW * 2.5) / 100,
                          backgroundColor:
                            this.state.toogleBtnStatus == 2
                              ? Colors.ButtonGreen
                              : Colors.whiteColor,
                        }}
                      ></View>
                    </View>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    this.setState({ toogleBtnStatus: 3 });
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      paddingTop: (mobileH * 2.5) / 100,
                    }}
                  >
                    <Text
                      style={{
                        top: (mobileH * 0.5) / 100,
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        alignSelf: "center",
                      }}
                    >
                      {Lang_chg.Statistics[config.language]}
                    </Text>
                    <View
                      style={{
                        justifyContent: "center",
                        paddingTop: (mobileH * 2.5) / 100,
                      }}
                    >
                      <View
                        style={{
                          height: (mobileH * 0.5) / 100,
                          width: (mobileW * 30) / 100,
                          marginBottom: (mobileW * 2.5) / 100,
                          backgroundColor:
                            this.state.toogleBtnStatus == 3
                              ? Colors.ButtonGreen
                              : Colors.whiteColor,
                        }}
                      ></View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              {this.state.toogleBtnStatus == 1 && (
                <View
                  style={{
                    backgroundColor: Colors.lightbackgroundcolor,
                    width: mobileW,
                    paddingVertical: (mobileH * 2) / 100,
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text
                      style={{
                        marginLeft: (mobileW * 1) / 100,
                        color: Colors.black_color,
                        fontSize: (mobileW * 4) / 100,
                      }}
                    >
                      {Lang_chg.Genrel[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 5) / 100,
                        height: (mobileW * 5) / 100,
                        tintColor: Colors.black_color,
                        marginLeft: (mobileW * 1) / 100,
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </View>
              )}
              {this.state.toogleBtnStatus == 2 && (
                <View>
                  <FlatList
                    data={this.state.profileVideo}
                    // horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ marginTop: (mobileH * 1) / 100 }}
                    renderItem={({ item, index }) => (
                      <View style={styles.realestateBox}>
                        <Image
                          source={item.image}
                          style={styles.realestateImage}
                        ></Image>
                        <View
                          style={{
                            alignSelf: "center",
                            width: (mobileW * 85) / 100,
                          }}
                        >
                          <Text style={styles.KoloMuanitxt}>{item.title}</Text>
                          <Text style={styles.KoloMuanitxt1}>
                            {item.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignSelf: "center",
                            alignItems: "center",
                            width: (mobileW * 85) / 100,
                            marginTop: (mobileH * 0.8) / 100,
                          }}
                        >
                          <Text
                            style={[
                              styles.Emailtxt,
                              { fontSize: (mobileW * 2.6) / 100 },
                            ]}
                          >
                            {"10 HOURS AGO]"}
                          </Text>
                        </View>
                      </View>
                    )}
                  />
                  <View
                    style={{
                      position: "absolute",
                      bottom: 0,
                      width: (mobileW * 38) / 100,
                      paddingVertical: (mobileH * 1.2) / 100,
                      backgroundColor: "#8ec448",
                      borderRadius: (mobileW * 14) / 100,
                      justifyContent: "center",
                      marginRight: (mobileW * 3.4) / 100,
                      marginTop: (mobileH * 2) / 100,
                      alignItems: "center",
                      flexDirection: "row",
                      alignSelf: "flex-end",
                    }}
                  >
                    <Image
                      source={localimag.AddPhotoPlusIcon}
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        right: (mobileW * 2) / 100,
                      }}
                    ></Image>
                    <Text
                      style={{ textAlign: "center", color: Colors.whiteColor }}
                    >
                      {Lang_chg.AddNewsVideo[config.language]}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <Footer
          activepage="ProfileScoccerPlayer"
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
              fname: "Proposal",
              name: "Proposals",
              image: localimag.proposalinactive_icon,
              activeimage: localimag.propasolactive_icon,
            },
            {
              fname: "Profile",
              name: "ProfileScoccerPlayer",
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
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.theme_color,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: "red",
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    backgroundColor: "red",
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 42) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: "center",
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: "center",
    shadowColor: "#000000",
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
  realestateImage: {
    width: (mobileW * 92) / 100,
    height: (mobileW * 36) / 100,
    borderTopLeftRadius: (mobileW * 3) / 100,
    borderTopRightRadius: (mobileW * 3) / 100,
  },
  SaleViewProperty: {
    width: (mobileW * 43) / 100,
    height: (mobileW * 16) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    borderWidth: (mobileW * 0.1) / 100,
    borderColor: Colors.black,
  },
  SaleViewProperty1: {
    flexDirection: "row",
    width: (mobileW * 29) / 100,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: (mobileH * 1.5) / 100,
  },
  estatehomeImage: {
    width: (mobileW * 6.5) / 100,
    height: (mobileW * 6.5) / 100,
  },
  KoloMuanitxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    paddingTop: (mobileH * 0.8) / 100,
  },
  KoloMuanitxt1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
    paddingTop: (mobileH * 0.8) / 100,
  },
  Bayerntxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    paddingLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallImage: {
    height: (mobileW * 2) / 100,
    width: (mobileW * 2) / 100,
  },
  residentalSmalltxt: {
    fontSize: (mobileW * 2.7) / 100,
    color: Colors.grey,
    fontFamily: Font.Fontregular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: (mobileW * 3) / 100,
  },
});
