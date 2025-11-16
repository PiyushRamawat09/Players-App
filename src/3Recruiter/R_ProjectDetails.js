import React, { Component } from "react";
import {
  Text,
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
import LinearGradient from "react-native-linear-gradient";
import { Dropdown } from "react-native-element-dropdown";
import HideWithKeyboard from "react-native-hide-with-keyboard";

export default class R_ProjectDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      proposalRequestArr: [
        { id: 0, image: localimag.boy3, name: "Alex james, 20", status: false },
        {
          id: 1,
          image: localimag.boy5,
          name: "Michael Hopper, 20",
          status: false,
        },
        { id: 2, image: localimag.boy3, name: "Alex james, 20", status: false },
        {
          id: 3,
          image: localimag.boy5,
          name: "Michael Hopper, 20",
          status: false,
        },
      ],
      project_id: this.props.route.params.project_id,
      other_user_id: this.props.route.params.other_user_id,
      player_ids: 0,
      project_name: "",
      position_name: "",
      project_description: "",
      nationality_image: "",
      nationality_name: "",
      who_you_are: "",
      other_user_name: "",
      other_user_img: "",
      other_user_nationality_image: "",
      other_user_nationality_name: "",
    };
  }
  componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.getProjectDetails(0);

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {}
    );
  }
  getProjectDetails = async (page) => {
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }

    let { project_id, other_user_id } = this.state;
    consolepro.consolelog({ project_id, other_user_id });

    let url =
      config.baseURL +
      "recruiter_get_hired_player.php?user_id=" +
      user_id_get +
      "&project_id=" +
      project_id +
      "&other_user_id=" +
      other_user_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          let data = obj.selected_arr;
          let ids = [];
          let players_list = obj.selected_arr.selected_player;
          this.setState({
            proposalRequestArr: players_list,
            project_name: data.project_name,
            position_name: data.position_name,
            project_description: data.project_description,
            nationality_image: data.nationality_image,
            nationality_name: data.nationality_name,
            who_you_are: data.who_you_are,
            other_user_name: data.other_user_name,
            other_user_img: data.other_user_image,
            other_user_nationality_image: data.other_user_nationality_image,
            other_user_nationality_name: data.other_user_nationality_name,
          });
          for (let i = 0; i < players_list.length; i++) {
            ids.push(players_list[i].player_id);
          }
          this.setState({ player_ids: ids.join(",") });

          consolepro.consolelog("ids", ids.join(","));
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

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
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

          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
            }}
          >
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.BackArrow}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Details[config.language]}
              </Text>
            </View>

            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            ></View>
          </View>
          <ScrollView
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 22) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
          >
            <View style={{ width: (mobileW * 100) / 100, alignSelf: "center" }}>
              {/* --------------other user details--------------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  marginTop: (mobileH * 3) / 100,
                  alignSelf: "center",
                }}
              >
                <View
                  style={{ width: (mobileW * 15) / 100, alignSelf: "center" }}
                >
                  <Image
                    source={{ uri: config.img_url + this.state.other_user_img }}
                    style={{
                      height: (mobileW * 10) / 100,
                      width: (mobileW * 10) / 100,
                      borderRadius: (mobileW * 4.3) / 100,
                    }}
                  />
                </View>
                <View
                  style={{ width: (mobileW * 50) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                      //marginTop: mobileH * 0.5 / 100
                    }}
                  >
                    {this.state.other_user_name}
                  </Text>
                  {this.state.who_you_are == 1 ? (
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}
                    >
                      Club
                    </Text>
                  ) : (
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}
                    >
                      Player
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    width: (mobileW * 20) / 100,
                    flexDirection: "row",
                    // marginTop:mobileW*2/100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 5) / 100,
                      marginLeft: (mobileW * 5) / 100,
                    }}
                  >
                    <Image
                      source={{
                        uri:
                          config.img_url +
                          this.state.other_user_nationality_image,
                      }}
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                        marginTop: (mobileW * 1) / 100,
                      }}
                    ></Image>
                  </View>
                  <View style={{ width: (mobileW * 15) / 100 }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        marginTop: (mobileH * 0.5) / 100,
                      }}
                    >
                      {this.state.other_user_nationality_name}
                    </Text>
                  </View>
                </View>
              </View>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.9) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.ProposalDetail[config.language]}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                  }}
                >
                  {this.state.project_name}
                </Text>
                <View
                  style={{
                    justifyContent: "space-between",
                    flexDirection: "row",
                    marginTop: (mobileW * 1) / 100,
                  }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      marginTop: (mobileW * 2) / 100,
                    }}
                  >
                    {this.state.position_name}
                  </Text>
                  {this.state.nationality_image != "NA" && (
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: "row",
                        marginTop: (mobileW * 2) / 100,
                      }}
                    >
                      <View
                        style={{
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 5) / 100,
                        }}
                      >
                        <Image
                          source={{
                            uri: config.img_url + this.state.nationality_image,
                          }}
                          style={{
                            height: (mobileW * 3) / 100,
                            width: (mobileW * 3) / 100,
                            marginTop: (mobileW * 1.3) / 100,
                          }}
                        ></Image>
                      </View>
                      <View style={{ width: (mobileW * 15) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.5) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                          }}
                        >
                          {this.state.nationality_name}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.greyColor,
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                  }}
                >
                  {this.state.project_description}
                </Text>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.7) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 5) / 100,
                }}
              ></View>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                {this.state.who_you_are == 0 ? (
                  <Text
                    style={{
                      fontSize: (mobileW * 3.9) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                      marginTop: (mobileW * 5) / 100,
                    }}
                  >
                    {Lang_chg.Clubs[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      fontSize: (mobileW * 3.9) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                      marginTop: (mobileW * 5) / 100,
                    }}
                  >
                    {Lang_chg.players[config.language]}
                  </Text>
                )}
                {this.state.proposalRequestArr != "NA" && (
                  <FlatList
                    data={this.state.proposalRequestArr}
                    contentContainerStyle={{ marginTop: (mobileW * 3) / 100 }}
                    //   numColumns={3}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      <LinearGradient
                        colors={["#E9F2DF", Colors.whiteColor]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={{
                          backgroundColor: Colors.theme_color,
                          paddingVertical: (mobileH * 2) / 100,
                          width: (mobileW * 90) / 100,
                          alignSelf: "center",
                          //paddingBottom: mobileH * 2.5 / 100,
                          marginTop: (mobileW * 2.5) / 100,
                          borderWidth: 1,
                          borderColor: Colors.lightGreen1,
                          borderRadius: (mobileW * 1.5) / 100,
                        }}
                      >
                        {/*  */}
                        <TouchableOpacity
                          activeOpacity={0.9}
                          style={{
                            width: (mobileW * 80) / 100,
                            flexDirection: "row",
                            marginBottom: (mobileW * 1) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <View
                            style={{
                              width: (mobileW * 12) / 100,
                              alignSelf: "center",
                            }}
                          >
                            <Image
                              source={
                                item.player_image != "NA"
                                  ? { uri: config.img_url + item.player_image }
                                  : localimag.userplaceholder
                              }
                              style={{
                                height: (mobileW * 8.5) / 100,
                                width: (mobileW * 8.5) / 100,
                                borderRadius: (mobileW * 4.3) / 100,
                              }}
                            />
                          </View>
                          <View
                            style={{
                              width: (mobileW * 48) / 100,
                              alignSelf: "center",
                            }}
                          >
                            {this.state.who_you_are == 0 ? (
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.3) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  //marginTop: mobileH * 0.5 / 100
                                }}
                              >
                                {item.player_name}, {item.player_age}
                              </Text>
                            ) : (
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.3) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  //marginTop: mobileH * 0.5 / 100
                                }}
                              >
                                {item.player_name}, {item.player_age}
                              </Text>
                            )}
                            <View style={{ flexDirection: "row" }}>
                              <View style={{ width: (mobileW * 5) / 100 }}>
                                <Image
                                  source={{
                                    uri:
                                      config.img_url + item.nationality_image,
                                  }}
                                  style={{
                                    height: (mobileW * 3.5) / 100,
                                    width: (mobileW * 3.5) / 100,
                                    marginTop: (mobileW * 1.3) / 100,
                                  }}
                                ></Image>
                              </View>
                              <View style={{ width: (mobileW * 15) / 100 }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontMedium,
                                    color: Colors.lightBlck,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}
                                >
                                  {item.nationality_name}
                                </Text>
                              </View>
                            </View>
                          </View>
                          {item.hired_status == 1 && (
                            <View
                              style={{
                                justifyContent: "center",
                                alignItems: "flex-start",
                                width: (mobileW * 20) / 100,
                                alignSelf: "center",
                                flexDirection: "row",
                              }}
                            >
                              <Image
                                source={localimag.checkHired}
                                style={{
                                  height: (mobileW * 5) / 100,
                                  width: (mobileW * 5) / 100,

                                  tintColor: Colors.theme_color,
                                }}
                              ></Image>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.theme_color,
                                }}
                              >
                                {Lang_chg.Hired[config.language]}
                              </Text>
                            </View>
                          )}
                        </TouchableOpacity>
                        {/*  */}
                      </LinearGradient>
                    )}
                  ></FlatList>
                )}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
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
    height: (mobileW * 35) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
  },
  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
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
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 46) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 38) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 4.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "flex-start",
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
    marginTop: (mobileH * 2) / 100,
    alignSelf: "center",
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 2) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.Grey2,
  },
  ViewText1: {
    flexDirection: "row",
    width: (mobileW * 42) / 100,
    alignSelf: "center",
    justifyContent: "space-between",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  TextInputStyle: {
    width: (mobileW * 75) / 100,
    color: Colors.Grey1,
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
    marginTop: (mobileH * 2) / 100,
  },
  ProposalView1: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2.2) / 100,
    marginTop: (mobileH * 2.5) / 100,
    alignSelf: "center",
    borderColor: Colors.Greentxt,
    borderWidth: 0.4,
  },
});
