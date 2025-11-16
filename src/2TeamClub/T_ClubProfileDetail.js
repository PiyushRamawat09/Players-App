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

class T_ClubProfileDetail extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      open_profile_id: this.props.route.params.open_profile_id,
      player_name: "",
      player_image: "",
      nationality_image: "",
      nationality_name: "",
      position_name: "",
      transfer_owner_note: "",
      transfer_owner_percentage: "",
      transfer_price: "",
      user_id: "",
      send_status: 0,

      transfer_price_by_you: "",
      transfer_percentege_by_you: "",
      transfer_note_by_you: "",
      proposal_status: "",
    };
  }

  componentDidMount() {
    consolepro.consolelog("i am in club details page");
    this.getopenProfileDetails(0);
  }
  getopenProfileDetails = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    this.setState({ user_id: user_id });
    let url =
      config.baseURL +
      "open_profile_detail.php?user_id=" +
      user_id +
      "&open_profile_id=" +
      this.state.open_profile_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

          if (obj.open_profile_detail_arr != "NA") {
            this.setState({
              player_name: obj.open_profile_detail_arr.player_name,
              player_image: obj.open_profile_detail_arr.player_image,
              nationality_image: obj.open_profile_detail_arr.nationality_image,
              nationality_name: obj.open_profile_detail_arr.nationality_name,
              position_name: obj.open_profile_detail_arr.position_name,
              transfer_owner_note:
                obj.open_profile_detail_arr.transfer_owner_note,
              transfer_owner_percentage:
                obj.open_profile_detail_arr.transfer_owner_percentage,
              transfer_price: obj.open_profile_detail_arr.transfer_price,
              send_status: obj.open_profile_detail_arr.send_status,
            });
          }
          if (obj.proposal_arr != "NA") {
            let data = obj.proposal_arr;
            this.setState({
              proposal_status: data.proposal_status,
              transfer_price_by_you: data.transfer_price_club,
              transfer_percentege_by_you: data.transfer_owner_percentage_club,
              transfer_note_by_you: data.transfer_note_club,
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

  sendRequest = () => {
    let { player_id, proposal_id } = this.state;
    consolepro.consolelog({ player_id, proposal_id });

    let url = config.baseURL + "club_to_club_send_proposal.php";

    var data = new FormData();
    data.append("user_id", this.state.user_id);
    data.append("proposal_status", 4); //4=send request , 5 = counter offer
    data.append("open_profile_id", this.state.open_profile_id);
    data.append("transfer_price_club", "");
    data.append("transfer_owner_percentege_club", "");
    data.append("transfer_note_club", "");

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);

    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);

        if (obj.success == "true") {
          this.getopenProfileDetails(1);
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
              width: (mobileW * 100) / 100,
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
                  alignSelf: "center",
                }}
                source={localimag.BackArrow}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 80) / 100, alignSelf: "center" }}>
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
          <View style={{ width: (mobileW * 95) / 100, alignSelf: "center" }}>
            {/*profilr detail  */}
            <View
              style={{
                alignSelf: "center",
                backgroundColor: Colors.whiteColor,
                width: (mobileW * 90) / 100,
                flexDirection: "row",
                paddingVertical: (mobileW * 3) / 100,
                marginTop: (mobileW * 5) / 100,
                //marginBottom:mobileW*1/100,
              }}
            >
              <View
                style={{ width: (mobileW * 18) / 100, alignSelf: "center" }}
              >
                <Image
                  style={{
                    height: (mobileW * 12) / 100,
                    width: (mobileW * 12) / 100,
                    alignSelf: "center",
                    borderRadius: (mobileW * 6) / 100,
                  }}
                  source={
                    this.state.player_image
                      ? { uri: config.img_url + this.state.player_image }
                      : localimag.userplaceholder
                  }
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
                  {this.state.player_name}
                </Text>
                <Text
                  style={{
                    color: Colors.theme_color,
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 2.7) / 100,
                  }}
                >
                  {this.state.position_name}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 15) / 100,
                  justifyContent: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 2.5) / 100,
                }}
              >
                <View style={{ width: (mobileW * 5) / 100 }}>
                  <Image
                    style={{
                      height: (mobileW * 3) / 100,
                      width: (mobileW * 3) / 100,
                      alignSelf: "center",
                      marginTop: (mobileW * 0.4) / 100,
                    }}
                    source={{
                      uri: config.img_url + this.state.nationality_image,
                    }}
                  ></Image>
                </View>
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 2.5) / 100,
                  }}
                >
                  {this.state.nationality_name}
                </Text>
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
                  ${this.state.transfer_price}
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
                  {this.state.transfer_owner_percentage}%
                </Text>
              </View>
            </View>
            {/* text */}
            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  color: Colors.lightBlck,
                  fontFamily: Font.FontMedium,
                  fontSize: (mobileW * 3) / 100,
                  lineHeight: (mobileW * 4.3) / 100,
                }}
              >
                {this.state.transfer_owner_note}
              </Text>
            </View>
            {/* button */}
            {this.state.send_status == 0 && (
              <View
                style={{
                  alignSelf: "center",
                  backgroundColor: Colors.whiteColor,
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  marginTop: (mobileW * 5) / 100,
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.sendRequest();
                  }}
                  style={{ width: (mobileW * 30) / 100, alignSelf: "center" }}
                >
                  <LinearGradient
                    style={{
                      paddingVertical: (mobileH * 0.6) / 100,
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 26) / 100,
                      paddingVertical: (mobileW * 1.9) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 2.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                        textAlign: "center",
                      }}
                    >
                      {Lang_chg.sendRequest[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <View
                  style={{ width: (mobileW * 45) / 100, alignSelf: "center" }}
                >
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate("T_CounterOffer", {
                        open_profile_id: this.state.open_profile_id,
                      })
                    }
                    style={{
                      paddingVertical: (mobileH * 0.6) / 100,
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 33) / 100,
                      paddingVertical: (mobileW * 1.9) / 100,
                      backgroundColor: Colors.whiteColor,
                      borderRadius: (mobileW * 4) / 100,
                      borderColor: Colors.ButtonYellow,
                      borderWidth: 1,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 2.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.ButtonYellow,
                        textAlign: "center",
                      }}
                    >
                      {Lang_chg.sendCounter_offer[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* ------------------information submitted by you-------------- */}
            {this.state.proposal_status == 5 && (
              <View
                style={{
                  marginTop: (mobileH * 3) / 100,
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    color: Colors.Greentxt,
                    fontFamily: Font.FontSemiBold,
                  }}
                >
                  {Lang_chg.InfoSubmittedByYou[config.language]}
                </Text>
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
                      {this.state.transfer_price_by_you}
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
                      {this.state.transfer_percentege_by_you}%
                    </Text>
                  </View>
                </View>

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      color: Colors.lightBlck,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 3) / 100,
                      lineHeight: (mobileW * 4.3) / 100,
                    }}
                  >
                    {this.state.transfer_note_by_you}
                  </Text>
                </View>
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
                  {Lang_chg.Rejected_txt[config.language]}
                </Text>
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
                  backgroundColor: Colors.lightGreen1,
                  paddingVertical: (mobileH * 1.5) / 100,
                }}
              >
                <Text
                  style={{
                    marginLeft: (mobileW * 2) / 100,
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.Greentxt,
                  }}
                >
                  {Lang_chg.accepeted_txt[config.language]}
                </Text>
              </View>
            )}
          </View>
        </SafeAreaView>
      </View>
    );
  }
}
export default T_ClubProfileDetail;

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
