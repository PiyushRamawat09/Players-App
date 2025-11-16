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
import FooterTeam from "../Provider/FooterTeam";
import LinearGradient from "react-native-linear-gradient";

import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from "react-native-document-picker";
import { Linking } from "react-native";
import RNFetchBlob from "rn-fetch-blob";
import DatePicker from "react-native-date-picker";
const month = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

import RBSheet from "react-native-raw-bottom-sheet";

export default class T_ProposalByClubsDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      proposalRequestArr: [
        {
          id: 0,
          image: localimag.teamLogo1,
          name: "Atletico Madrid",
          status: true,
        },
        {
          id: 1,
          image: localimag.groplogo1,
          name: "Atletico Madrid",
          status: false,
        },
        {
          id: 2,
          image: localimag.teamLogo1,
          name: "Atletico Madrid",
          status: false,
        },
      ],
      open_profile_id: this.props.route.params.open_profile_id,
      club_request_arr: "NA",
      player_image: "",
      player_name: "",
      player_nationality_image: "",
      player_nationality_name: "",
      player_position_name: "",
      transfer_owner_note: "",
      transfer_owner_percentage: "",
      transfer_price: "",
      requested_club_arr: "NA",
    };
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
        this.getProposalsDetails(1);
      }
    );
    this.getProposalsDetails(0);
  }
  getProposalsDetails = async (page) => {
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      "club_get_all_request_for_open_profile.php?user_id=" +
      user_id_get +
      "&open_profile_id=" +
      this.state.open_profile_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });
          let data = obj.open_profile_detail_arr;
          if (data != "NA") {
            this.setState({
              player_image: data.player_image,
              player_name: data.player_name,
              player_nationality_image: data.player_nationality_image,
              player_nationality_name: data.player_nationality_name,
              player_position_name: data.player_position_name,
              transfer_owner_percentage: data.transfer_owner_percentage,
              transfer_price: data.transfer_price,
              transfer_owner_note: data.transfer_owner_note,
            });
          }
          let data1 = obj.requested_club_arr;
          if (data1 != "NA") {
            this.setState({
              requested_club_arr: data1,
            });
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
              marginTop: (mobileW * 3) / 100,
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
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              // paddingBottom: mobileH * 30 / 100
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ width: (mobileW * 100) / 100, alignSelf: "center" }}>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  marginBottom: (mobileW * 1) / 100,
                  marginTop: (mobileW * 8) / 100,
                  alignSelf: "center",
                }}
              >
                <View
                  style={{ width: (mobileW * 12) / 100, alignSelf: "center" }}
                >
                  <Image
                    source={{ uri: config.img_url + this.state.player_image }}
                    style={{
                      height: (mobileW * 10) / 100,
                      width: (mobileW * 10) / 100,
                      borderRadius: (mobileW * 5) / 100,
                    }}
                  />
                </View>
                <View
                  style={{ width: (mobileW * 60) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      //marginTop: mobileH * 0.5 / 100
                    }}
                  >
                    {this.state.player_name}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      // marginTop: mobileH * 0.5 / 100
                    }}
                  >
                    {this.state.player_position_name}
                  </Text>
                </View>
                <View
                  style={{ width: (mobileW * 20) / 100, flexDirection: "row" }}
                >
                  <View
                    style={{
                      width: (mobileW * 4) / 100,
                      marginLeft: (mobileW * 1) / 100,
                    }}
                  >
                    <Image
                      source={{
                        uri:
                          config.img_url + this.state.player_nationality_image,
                      }}
                      style={{
                        height: (mobileW * 3.5) / 100,
                        width: (mobileW * 3.5) / 100,
                        marginTop: (mobileW * 1) / 100,
                      }}
                    ></Image>
                  </View>
                  <View style={{ width: (mobileW * 15) / 100 }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 2.8) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        marginTop: (mobileH * 0.5) / 100,
                      }}
                    >
                      {this.state.player_nationality_name}
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: (mobileW * 3) / 100,
                }}
              >
                <View style={{ width: (mobileW * 30) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.Grey2,
                    }}
                  >
                    {Lang_chg.TransferPrice[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.Grey2,
                    }}
                  >
                    $ {this.state.transfer_price}
                  </Text>
                </View>
                <View style={{ width: (mobileW * 50) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.Grey2,
                    }}
                  >
                    {Lang_chg.TransferPercentage[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.Grey2,
                    }}
                  >
                    {this.state.transfer_owner_percentage}%
                  </Text>
                </View>
              </View>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 1) / 100,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.Grey2,
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                  }}
                >
                  {this.state.transfer_owner_note}
                </Text>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.5) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 4) / 100,
                }}
              ></View>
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
                  {Lang_chg.request[config.language]}
                </Text>
              </View>
              <FlatList
                data={this.state.requested_club_arr}
                contentContainerStyle={{ marginTop: (mobileW * 3) / 100 }}
                //   numColumns={3}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      this.props.navigation.navigate(
                        "T_ProposalByClubRequestsDetail",
                        {
                          proposal_id: item.proposal_id,
                          open_profile_id: this.state.open_profile_id,
                        }
                      );
                    }}
                  >
                    <LinearGradient
                      colors={["#E9F2DF", Colors.whiteColor]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={{
                        backgroundColor: Colors.whiteColor,
                        paddingVertical: (mobileH * 2) / 100,
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        //paddingBottom: mobileH * 2.5 / 100,
                        marginTop: (mobileH * 1) / 100,
                        borderWidth: 1,
                        borderColor: Colors.lightGreen1,
                        borderRadius: (mobileW * 1.5) / 100,
                      }}
                    >
                      {/*  */}
                      <View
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
                            source={{ uri: config.img_url + item.club_image }}
                            style={{
                              height: (mobileW * 8) / 100,
                              width: (mobileW * 8) / 100,
                              //borderRadius:mobileW*4.3/100,
                            }}
                          />
                        </View>
                        <View
                          style={{
                            width: (mobileW * 38) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 3.3) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,
                              //marginTop: mobileH * 0.5 / 100
                            }}
                          >
                            {item.club_name}
                          </Text>
                          <View
                            style={{
                              width: (mobileW * 20) / 100,
                              flexDirection: "row",
                            }}
                          >
                            <View style={{ width: (mobileW * 4) / 100 }}>
                              <Image
                                source={{
                                  uri:
                                    config.img_url +
                                    item.club_nationality_image,
                                }}
                                style={{
                                  height: (mobileW * 3.8) / 100,
                                  width: (mobileW * 3.8) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}
                              ></Image>
                            </View>
                            <View style={{ width: (mobileW * 15) / 100 }}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileH * 0.5) / 100,
                                }}
                              >
                                {item.club_nationality_name}
                              </Text>
                            </View>
                          </View>
                        </View>
                        {/* Accept reject btn */}

                        <View
                          style={{
                            width: (mobileW * 32) / 100,
                            alignSelf: "center",
                            flexDirection: "row",
                            marginBottom: (mobileW * 2) / 100,
                            justifyContent: "flex-end",
                          }}
                        >
                          {item.proposal_status != 7 &&
                            item.proposal_status != 9 && (
                              <View
                                style={{
                                  flexDirection: "row",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <TouchableOpacity
                                  style={{ width: (mobileW * 15.5) / 100 }}
                                  activeOpacity={0.7}
                                >
                                  <LinearGradient
                                    style={{
                                      paddingVertical: (mobileH * 0.4) / 100,
                                      borderRadius: (mobileW * 8) / 100,
                                      width: (mobileW * 15) / 100,
                                    }}
                                    start={{ x: 1, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    colors={[
                                      Colors.ButtonGreen,
                                      Colors.ButtonYellow,
                                    ]}
                                  >
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 2.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.whiteColor,
                                        textAlign: "center",
                                      }}
                                    >
                                      {Lang_chg.Accept[config.language]}
                                    </Text>
                                  </LinearGradient>
                                </TouchableOpacity>

                                <View
                                  style={{
                                    width: (mobileW * 15) / 100,
                                    alignSelf: "center",
                                  }}
                                >
                                  <TouchableOpacity
                                    style={{ width: (mobileW * 30) / 100 }}
                                    activeOpacity={0.7}
                                  >
                                    <TouchableOpacity
                                      style={{
                                        paddingVertical: (mobileH * 0.3) / 100,
                                        borderRadius: (mobileW * 8) / 100,
                                        width: (mobileW * 15) / 100,
                                        borderColor: Colors.pitch,
                                        borderWidth: 1,
                                        borderRadius: (mobileW * 4) / 100,
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.DrakPink,
                                          textAlign: "center",
                                        }}
                                      >
                                        {Lang_chg.Reject[config.language]}
                                      </Text>
                                    </TouchableOpacity>
                                  </TouchableOpacity>
                                </View>
                              </View>
                            )}
                          {item.proposal_status == 7 && (
                            <View
                              style={{
                                alignSelf: "center",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                marginBottom: (mobileW * 2) / 100,
                              }}
                            >
                              <View
                                style={{
                                  height: (mobileW * 2) / 100,
                                  width: (mobileW * 2) / 100,
                                  borderRadius: (mobileW * 1) / 100,
                                  backgroundColor: Colors.redColor,
                                }}
                              ></View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.DrakPink,
                                  textAlign: "center",
                                  marginLeft: (mobileW * 1) / 100,
                                }}
                              >
                                {Lang_chg.Reject[config.language]}
                              </Text>
                            </View>
                          )}
                          {item.proposal_status == 9 && (
                            <View
                              style={{
                                alignSelf: "center",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                marginBottom: (mobileW * 2) / 100,
                              }}
                            >
                              <View
                                style={{
                                  height: (mobileW * 2) / 100,
                                  width: (mobileW * 2) / 100,
                                  borderRadius: (mobileW * 1) / 100,
                                  backgroundColor: Colors.Greentxt1,
                                }}
                              ></View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.Greentxt,
                                  textAlign: "center",
                                  marginLeft: (mobileW * 1) / 100,
                                }}
                              >
                                {Lang_chg.accepeted_txt[config.language]}
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>

                      <View
                        style={{
                          width: (mobileW * 56) / 100,
                          alignSelf: "center",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginTop: (mobileW * 2) / 100,
                        }}
                      >
                        <View style={{ width: (mobileW * 30) / 100 }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.Grey2,
                            }}
                          >
                            {Lang_chg.TransferPrice[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.Grey2,
                            }}
                          >
                            $ {item.transfer_price_club}
                          </Text>
                        </View>
                        <View style={{ width: (mobileW * 50) / 100 }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.Grey2,
                            }}
                          >
                            {Lang_chg.TransferPercentage[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.Grey2,
                            }}
                          >
                            {item.transfer_owner_percentege_club}%
                          </Text>
                        </View>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              ></FlatList>
            </View>
          </KeyboardAwareScrollView>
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
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.black_color,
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
    width: (mobileW * 77) / 100,
    color: Colors.Grey1,
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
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
