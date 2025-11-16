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
import FooterRrcruiter from "../Provider/FooterRrcruiter";
import LinearGradient from "react-native-linear-gradient";
import { firebaseprovider } from "../Provider/utilslib/Utils";

class R_MyEarnings extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      headerList: [
        {
          id: 0,
          name: Lang_chg.earning_history_txt[config.language],
          status: true,
        },
        {
          id: 1,
          name: Lang_chg.withdrawal_history_txt[config.language],
          status: false,
        },
      ],
      tabId: 0,
      withdraw_history_arr: "",
      earning_history_arr: "",
      available_amount: "",
      total_earning: "",
      total_withdraw_amount: "",
      user_name: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    firebaseprovider.firebaseUserGetInboxCount();
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.props.navigation.addListener("focus", () => {
      this.get_my_earning(0);
    });
    this.get_my_earning(1);
  }
  get_my_earning = async (page) => {
    let user_details = await localStorage.getItemObject("user_arr");

    let user_id = user_details.user_id;
    this.setState({
      user_name: user_details.name,
    });

    let url = config.baseURL + "my_earning.php?user_id=" + user_id;

    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, page)
      .then((obj) => {
        if (obj.success == "true") {
          console.log("obj", obj);
          this.setState({
            available_amount: obj.available_amount,
            total_earning: obj.total_earning,
            total_withdraw_amount: obj.total_withdraw_amount,
          });
          if (obj.earning_history_arr != "NA") {
            this.setState({
              earning_history_arr: obj.earning_history_arr,
            });
          } else {
            this.setState({
              earning_history_arr: "NA",
            });
          }
          if (obj.withdraw_history_arr != "NA") {
            this.setState({
              withdraw_history_arr: obj.withdraw_history_arr,
            });
          } else {
            this.setState({
              withdraw_history_arr: "NA",
            });
          }
        } else {
          // if (obj.active_status == msgTitle.deactivate[config.language] || obj.msg[config.language] == msgTitle.usererr[config.language]) {
          //   usernotfound.loginFirst(this.props, obj.msg[config.language])
          // } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          // }
          return false;
        }
      })
      .catch((error) => {
        console.log("-------- error ------- " + error);
      });
  };
  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    consolepro.consolelog("category_arr", category_arr);
    consolepro.consolelog("id", id);
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
  };

  handleBackPress = () => {
    return true;
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Header start */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: (mobileW * 90) / 100,
              height: (mobileW * 11) / 100,
              alignSelf: "center",
              marginTop: (mobileW * 2) / 100,
            }}
          >
            <View></View>
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,

                textAlign: "center",
              }}
            >
              {Lang_chg.R_MyEarnings[config.language]}
            </Text>
            <View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  this.props.navigation.navigate("WithrawlRequest")
                }
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
              >
                <Image
                  resizeMode="contain"
                  source={localimag.AddPhotoPlusIcon}
                  style={{
                    height: (mobileW * 5) / 100,
                    width: (mobileW * 5) / 100,
                  }}
                ></Image>
              </TouchableOpacity>
            </View>
          </View>
          {/* Header end*/}

          <ScrollView
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 20) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
          >
            <ImageBackground
              style={{
                // height: mobileW * 35 / 100,
                padding: (mobileH * 3) / 100,
                width: (mobileW * 89) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 5) / 100,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 5,
                },
                shadowOpacity: 0.34,
                shadowRadius: 6.27,

                elevation: 10,
                backgroundColor: Colors.whiteColor,
                borderRadius: (mobileW * 3) / 100,
                marginBottom: (mobileW * 2) / 100,
              }}
              source={localimag.earningImgBg}
              imageStyle={{ borderRadius: (mobileW * 3) / 100 }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  alignSelf: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 6) / 100,
                    color: "#169031",
                    textAlign: "center",
                  }}
                >
                  $ {this.state.available_amount}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3) / 100,
                    color: Colors.black_color,
                    textAlign: "center",
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.avail_amount[config.language]}
                </Text>
              </View>
              <View
                style={{
                  marginTop: (mobileH * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "center",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 6) / 100,
                      color: "#169031",
                      textAlign: "center",
                    }}
                  >
                    $ {this.state.total_earning}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3) / 100,
                      color: Colors.black_color,
                      textAlign: "center",
                      marginTop: (mobileW * 2) / 100,
                    }}
                  >
                    {Lang_chg.total_earning[config.language]}
                  </Text>
                </View>
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "center",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 6) / 100,
                      color: "#169031",
                      textAlign: "center",
                    }}
                  >
                    $ {this.state.total_withdraw_amount}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3) / 100,
                      color: Colors.black_color,
                      textAlign: "center",
                      marginTop: (mobileW * 2) / 100,
                    }}
                  >
                    {Lang_chg.withdrawal_amount[config.language]}
                  </Text>
                </View>
              </View>
            </ImageBackground>
            {/* --------------tab---------------- */}
            <View style={{ width: mobileW }}>
              <FlatList
                data={this.state.headerList}
                contentContainerStyle={
                  {
                    //borderBottomColor:Colors.lightGray,
                    //borderBottomWidth:4
                  }
                }
                horizontal={true}
                scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      this.getView(item, index);
                    }}
                    style={[
                      {
                        paddingVertical: (mobileW * 3) / 100,
                        width: (mobileW * 50) / 100,
                      },
                      item.status == true
                        ? {
                            borderBottomColor: Colors.greentabbottom,
                            borderBottomWidth: (mobileW * 0.8) / 100,
                          }
                        : {
                            borderBottomColor: Colors.lightGray,
                            borderBottomWidth: 0.8,
                          },
                    ]}
                  >
                    <Text
                      style={{
                        textAlign: "center",
                        fontFamily: Font.FontSemiBold,
                        color:
                          item.status == true
                            ? Colors.black_color
                            : Colors.Grey2,
                        fontSize: (mobileW * 3.7) / 100,
                      }}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                )}
              ></FlatList>
            </View>
            {this.state.tabId == 0 && (
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                {this.state.earning_history_arr != "NA" ? (
                  <FlatList
                    data={this.state.earning_history_arr}
                    contentContainerStyle={{ marginTop: (mobileW * 2) / 100 }}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          alignSelf: "center",
                        }}
                      >
                        <View
                          style={{
                            backgroundColor: Colors.whiteColor,
                            paddingVertical: (mobileH * 2) / 100,
                            borderWidth: 1,
                            borderColor: Colors.whiteColor,
                            width: (mobileW * 89) / 100,
                            alignSelf: "center",
                            marginTop: (mobileW * 1.5) / 100,
                            marginBottom: (mobileW * 1.5) / 100,
                            elevation: 4,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.1,
                            shadowRadius: 1,
                            borderRadius: (mobileW * 2) / 100,
                          }}
                        >
                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              flexDirection: "row",
                              alignSelf: "center",
                            }}
                          >
                            <Text
                              style={{
                                fontSize: (mobileW * 3) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {Lang_chg.dateAndTime[config.language]} :{" "}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {" "}
                              {item.updatetime_get}
                            </Text>
                          </View>
                          {/* line */}
                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              height: 1,
                              backgroundColor: Colors.Grey4,
                              alignSelf: "center",
                              marginTop: (mobileW * 3) / 100,
                              marginBottom: (mobileW * 3) / 100,
                            }}
                          ></View>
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
                                    ? {
                                        uri: config.img_url + item.player_image,
                                      }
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
                              {item.usertype == 1 ? (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.8) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.lightBlck,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}
                                >
                                  {Lang_chg.player[config.language]}
                                </Text>
                              ) : (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.8) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.lightBlck,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}
                                >
                                  {Lang_chg.Club[config.language]}
                                </Text>
                              )}
                            </View>
                            <View
                              style={{
                                width: (mobileW * 20) / 100,
                                alignSelf: "center",
                                alignItems: "flex-end",
                              }}
                            >
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.8) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.theme_color,
                                  //marginTop: mobileH * 0.5 / 100
                                }}
                              >
                                ${item.amount}
                              </Text>
                            </View>
                          </TouchableOpacity>
                          {/*  */}
                        </View>
                      </View>
                    )}
                  ></FlatList>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                      marginTop: (mobileH * 15) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {Lang_chg.no_earning_history[config.language]}
                    </Text>
                  </View>
                )}
              </View>
            )}
            {this.state.tabId == 1 && (
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                {this.state.withdraw_history_arr != "NA" ? (
                  <FlatList
                    data={this.state.withdraw_history_arr}
                    contentContainerStyle={{ marginTop: (mobileW * 2) / 100 }}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          alignSelf: "center",
                        }}
                      >
                        <View
                          style={{
                            backgroundColor: Colors.whiteColor,
                            paddingVertical: (mobileH * 2) / 100,
                            borderWidth: 1,
                            borderColor: Colors.whiteColor,
                            width: (mobileW * 89) / 100,
                            alignSelf: "center",
                            marginTop: (mobileW * 1.5) / 100,
                            marginBottom: (mobileW * 1.5) / 100,
                            elevation: 4,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.1,
                            shadowRadius: 1,
                            borderRadius: (mobileW * 2) / 100,
                          }}
                        >
                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              flexDirection: "row",
                              alignSelf: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.black_color,
                              }}
                            >
                              #787584657846
                            </Text>
                            {item.status == 0 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.redColor,
                                }}
                              >
                                {Lang_chg.pending_txt[config.language]}
                              </Text>
                            )}
                            {item.status == 1 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.Greentxt,
                                }}
                              >
                                {Lang_chg.completed_txt[config.language]}
                              </Text>
                            )}

                            {item.status == 2 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.redColor,
                                }}
                              >
                                {Lang_chg.reject_txt[config.language]}
                              </Text>
                            )}
                          </View>
                          {/* line */}
                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              height: 1,
                              backgroundColor: Colors.Grey4,
                              alignSelf: "center",
                              marginTop: (mobileW * 3) / 100,
                              marginBottom: (mobileW * 3) / 100,
                            }}
                          ></View>
                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              flexDirection: "row",
                              alignSelf: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <Text
                              style={{
                                fontSize: (mobileW * 3.5) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.black_color,
                              }}
                            >
                              {item.bank_account_name}
                            </Text>

                            <Text
                              style={{
                                fontSize: (mobileW * 3.5) / 100,
                                fontFamily: Font.FontBold,
                                color: Colors.theme_color,
                              }}
                            >
                              ${item.withdrawl_amount}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 80) / 100,

                              alignSelf: "center",
                            }}
                          >
                            <Text
                              style={{
                                fontSize: (mobileW * 3) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {item.account_no}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 3) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {item.ifsc_code}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 3) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {item.description}
                            </Text>

                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                              }}
                            >
                              {item.updatetime_get}
                            </Text>
                          </View>
                        </View>
                      </View>
                    )}
                  ></FlatList>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                      marginTop: (mobileH * 15) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {Lang_chg.no_withdrawal_history[config.language]}
                    </Text>
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <FooterRrcruiter
          activepage="R_MyEarnings"
          usertype={1}
          footerpage={[
            {
              fname: "Home",
              name: "R_Home",
              image: localimag.homeinactive_icon,
              activeimage: localimag.homeactive_icon,
              countshow: false,
            },
            {
              fname: "My Projects",
              name: "R_MyProject",
              image: localimag.myproject,
              activeimage: localimag.project_active,
              countshow: false,
            },
            {
              fname: "Messages",
              name: "R_Messages",
              image: localimag.message,
              activeimage: localimag.mesage_active,
              countshow: count_inbox,
            },
            {
              fname: "My Earnings",
              name: "R_MyEarnings",
              image: localimag.coin,
              activeimage: localimag.earningactive,
              countshow: false,
            },
            {
              fname: "Profile",
              name: "R_Profile",
              image: localimag.profileinactive_icon,
              activeimage: localimag.profileactive_icon,
              countshow: false,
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
export default R_MyEarnings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  line: {
    width: (mobileW * 100) / 100,
    height: 1,
    backgroundColor: Colors.lightGray,
  },
  text: {
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
  },
  image: {
    height: (mobileW * 3.7) / 100,
    width: (mobileW * 3.7) / 100,
    marginTop: (mobileW * 0.4) / 100,
  },
});
