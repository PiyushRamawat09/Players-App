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

class T_ProposalByClubRequestsDetail extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      proposal_id: this.props.route.params.proposal_id,
      open_profile_id: this.props.route.params.open_profile_id,
      club_image: "",
      club_name: "",
      club_nationality_image: "",
      club_nationality_name: "",
      proposal_status: "",
      transfer_owner_percentege_club: "",
      transfer_price_club: "",
      transfer_note_club: "",
      player_arr: "NA",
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
      "club_get_request_detail_for_open_profile.php?user_id=" +
      user_id_get +
      "&proposal_id=" +
      this.state.proposal_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });
          let data = obj.requested_club_arr[0];
          let player_arr = obj.player_arr;
          if (player_arr != "NA") {
            this.setState({ player_arr: player_arr });
          }
          if (data != "NA") {
            this.setState({
              club_image: data.club_image,

              club_name: data.club_name,
              club_nationality_image: data.club_nationality_image,
              club_nationality_name: data.club_nationality_name,
              proposal_status: data.proposal_status,
              transfer_owner_percentege_club:
                data.transfer_owner_percentege_club,
              transfer_price_club: data.transfer_price_club,
              transfer_note_club: data.transfer_note_club,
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
  accept_reject = (proposal_status) => {
    let { player_arr } = this.state;
    consolepro.consolelog({ proposal_status, player_arr });
    let data1 = player_arr.previous_team_id;
    let previous_team_id = [];
    let previous_team_from_date = [];
    let previous_team_to_date = [];
    for (let i = 0; i < data1.length; i++) {
      previous_team_id.push(data1[i].previous_team_id_get);
      previous_team_from_date.push(data1[i].previous_team_from_date);
      previous_team_to_date.push(data1[i].previous_team_to_date);
    }
    consolepro.consolelog(previous_team_id, previous_team_id.join(","));
    consolepro.consolelog(
      previous_team_from_date,
      previous_team_from_date.join(",")
    );
    consolepro.consolelog(
      previous_team_to_date,
      previous_team_to_date.join(",")
    );

    let url = config.baseURL + "club_accept_open_profile_request.php";

    var data = new FormData();
    data.append("user_id", this.state.user_id);
    data.append("proposal_id", this.state.proposal_id);
    data.append("proposal_status", proposal_status);
    data.append("open_profile_id", this.state.open_profile_id);
    data.append("previous_team_id", previous_team_id.join(","));
    data.append("previous_team_from_date", previous_team_from_date.join(","));
    data.append("previous_team_to_date", previous_team_to_date.join(","));

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);

    //  return false;
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);

        if (obj.success == "true") {
          this.getProposalsDetails(1);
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
      });
  };
  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
              marginTop: (mobileW * 2) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            >
              <Image
                style={{
                  height: (mobileW * 4.5) / 100,
                  width: (mobileW * 4.5) / 100,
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
          {/* header end */}
          <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
            <Text
              style={{
                color: Colors.lightBlck,
                fontFamily: Font.FontBold,
                fontSize: (mobileW * 4) / 100,
                marginTop: (mobileW * 8) / 100,
                //marginLeft:mobileW*2.5/100,
              }}
            >
              {Lang_chg.offerSendByClub[config.language]}
            </Text>
            {/*profilr detail  */}
            <View
              style={{
                alignSelf: "center",
                backgroundColor: Colors.whiteColor,
                width: (mobileW * 90) / 100,
                flexDirection: "row",
                paddingVertical: (mobileW * 3) / 100,
                marginTop: (mobileW * 2) / 100,
                //marginBottom:mobileW*1/100,
              }}
            >
              <View
                style={{ width: (mobileW * 12) / 100, alignSelf: "center" }}
              >
                <Image
                  style={{
                    height: (mobileW * 9) / 100,
                    width: (mobileW * 9) / 100,
                    //borderRadius:mobileW*6/100
                  }}
                  source={{ uri: config.img_url + this.state.club_image }}
                ></Image>
              </View>
              <View
                style={{
                  width: (mobileW * 57) / 100,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                  }}
                >
                  {this.state.club_name}
                </Text>
                <View
                  style={{
                    width: (mobileW * 15) / 100,
                    flexDirection: "row",
                    // marginTop:mobileW*1/100,
                  }}
                >
                  <View style={{ width: (mobileW * 4.5) / 100 }}>
                    <Image
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                        marginTop: (mobileW * 0.3) / 100,
                      }}
                      source={{
                        uri: config.img_url + this.state.club_nationality_image,
                      }}
                    ></Image>
                  </View>
                  <Text
                    style={{
                      color: Colors.lightBlck,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 2.8) / 100,
                    }}
                  >
                    {this.state.club_nationality_name}
                  </Text>
                </View>
              </View>
            </View>
            {/* transfer price */}
            <View
              style={{
                alignSelf: "center",
                justifyContent: "center",
                backgroundColor: Colors.whiteColor,
                width: (mobileW * 90) / 100,
                flexDirection: "row",
                paddingVertical: (mobileW * 3) / 100,
              }}
            >
              <View
                style={{ width: (mobileW * 45) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                  }}
                >
                  {Lang_chg.TransferPrice[config.language]}
                </Text>
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3) / 100,
                    paddingVertical: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.doller[config.language]}{" "}
                  {this.state.transfer_price_club}
                </Text>
              </View>
              <View
                style={{ width: (mobileW * 45) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                  }}
                >
                  {Lang_chg.TransferPercentage[config.language]}
                </Text>
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3) / 100,
                    paddingVertical: (mobileW * 1) / 100,
                  }}
                >
                  {this.state.transfer_owner_percentege_club}%
                </Text>
              </View>
            </View>

            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  color: Colors.lightBlck,
                  fontFamily: Font.FontMedium,
                  fontSize: (mobileW * 3) / 100,
                  lineHeight: (mobileW * 4.3) / 100,
                }}
              >
                {this.state.transfer_note_club}
              </Text>
            </View>

            {/* Accept reject btn */}
            {this.state.proposal_status != 9 &&
              this.state.proposal_status != 7 && (
                <View
                  style={{
                    width: (mobileW * 95) / 100,
                    flexDirection: "row",
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.accept_reject(9);
                    }}
                    style={{ width: (mobileW * 20) / 100 }}
                  >
                    <LinearGradient
                      style={{
                        paddingVertical: (mobileH * 0.8) / 100,
                        borderRadius: (mobileW * 8) / 100,
                        width: (mobileW * 19) / 100,
                      }}
                      start={{ x: 1, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 2.7) / 100,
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
                    style={{ width: (mobileW * 19) / 100, alignSelf: "center" }}
                  >
                    <View
                      style={{ width: (mobileW * 30) / 100 }}
                      activeOpacity={0.7}
                    >
                      <TouchableOpacity
                        activeOpacity={1}
                        onPress={() => {
                          this.accept_reject(7);
                        }}
                        style={{
                          paddingVertical: (mobileH * 0.7) / 100,
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 19) / 100,
                          borderColor: Colors.pitch,
                          borderWidth: 1,
                          borderRadius: (mobileW * 4) / 100,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 2.6) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.DrakPink,
                            textAlign: "center",
                          }}
                        >
                          {Lang_chg.Reject[config.language]}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            {this.state.proposal_status == 9 && (
              <View
                style={{
                  width: mobileW,
                  alignSelf: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: (mobileH * 3) / 100,
                  backgroundColor: Colors.ButtonGreen,
                  paddingVertical: (mobileH * 1.5) / 100,
                }}
              >
                <Image
                  resizeMode="contain"
                  source={localimag.checkHired}
                  style={{
                    height: (mobileW * 4) / 100,
                    width: (mobileW * 4) / 100,
                  }}
                ></Image>
                <Text
                  style={{
                    marginLeft: (mobileW * 2) / 100,
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.whiteColor,
                  }}
                >
                  {Lang_chg.accepeted_txt[config.language]}
                </Text>
              </View>
            )}
            {this.state.proposal_status == 7 && (
              <View
                style={{
                  width: mobileW,
                  alignSelf: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: (mobileH * 3) / 100,
                  backgroundColor: Colors.LightRed1,
                  paddingVertical: (mobileH * 1.5) / 100,
                }}
              >
                <Text
                  style={{
                    marginLeft: (mobileW * 2) / 100,
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.redColor,
                  }}
                >
                  {Lang_chg.Rejected_txt}
                </Text>
              </View>
            )}
          </View>
        </SafeAreaView>
      </View>
    );
  }
}
export default T_ProposalByClubRequestsDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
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
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.1) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.2) / 100,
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
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 44) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 4) / 100,
    marginRight: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 3) / 100,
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
    fontSize: (mobileW * 2) / 100,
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
