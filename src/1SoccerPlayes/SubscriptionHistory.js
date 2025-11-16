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
import { color } from "react-native-reanimated";
class SubscriptionHistory extends Component {
  constructor(props) {
    super(props);
    this.state = {
      subscription_arr: "",
      user_name: "",
      user_type: "",
      user_id: "",
    };
  }
  componentDidMount() {
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.getplayersubcription(0);
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        this.getplayersubcription(1);
      }
    );
  }
  getplayersubcription = async (page) => {
    let result = await localStorage.getItemObject("user_arr");
    if (result != null) {
      this.setState({
        user_id: result.user_id,
        user_type: result.user_type,
        user_name: result.name,
      });
    }
    let url =
      config.baseURL +
      "get_player_subscription_history.php?user_id=" +
      result.user_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          if (obj.subscription_arr) {
            this.setState({
              subscription_arr: obj.subscription_arr,
            });
          } else {
            this.setState({
              subscription_arr: "NA",
            });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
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

  buy_subscription = () => {
    this.props.navigation.navigate("Add_card", {
      subcription_arr: this.state.subscription_arr,
      pagenev: this.state.pagenev,
    });
  };

  cancel_subcription = async (user_subscription_id) => {
    let user_details1 = await localStorage.getItemObject("user_arr");
    let url = config.baseURL + "cancle_subscription.php";
    var data = new FormData();
    data.append("user_id", user_details1.user_id);
    data.append("user_subscription_id", user_subscription_id);

    consolepro.consolelog("dataaa", data);
    consolepro.consolelog("url", url);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        if (obj.success == "true") {
          this.getplayersubcription(1);
        } else {
          if (obj.active_status == 0 || obj.account_active_status == 0) {
            setTimeout(() => {
              config.checkUserDeactivate(this.props.navigation);
            }, 300);
            return false;
          } else {
            setTimeout(() => {
              msgProvider.alert(
                msgTitle.information[config.language],
                obj.msg[config.language],
                false
              );
            }, 300);
          }
          return false;
        }
      })
      .catch((err) => {
        consolepro.consolelog("err", err);
      });
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor={Colors.whiteColor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <View
          style={{
            alignSelf: "center",
            backgroundColor: Colors.theme_color,
            width: (mobileW * 100) / 100,
          }}
        >
          <View
            style={{
              alignSelf: "center",
              backgroundColor: Colors.theme_color,
              width: (mobileW * 90) / 100,
              flexDirection: "row",
              paddingVertical: (mobileW * 3) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ width: (mobileW * 10) / 100 }}
            >
              <Image
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
                source={localimag.back}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100 }}>
              <Text
                style={{
                  color: Colors.white_color,
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 4.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.SubscriptionHistory[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          <View
            style={{
              alignSelf: "center",
              marginTop: (mobileW * 1) / 100,
              backgroundColor: Colors.whiteColor,
              width: (mobileW * 100) / 100,
              borderTopLeftRadius: (mobileW * 5) / 100,
              borderTopRightRadius: (mobileW * 5) / 100,
            }}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ width: mobileW, alignItems: "center" }}
              keyboardShouldPersistTaps="handled"
            >
              {this.state.subscription_arr != "NA" ? (
                <FlatList
                  data={this.state.subscription_arr}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingBottom: (mobileH * 20) / 100,
                  }}
                  renderItem={({ item, index }) => (
                    <View>
                      <View
                        style={{
                          alignSelf: "center",
                          marginTop: (mobileW * 7) / 100,
                          backgroundColor: Colors.whiteColor,
                          width: (mobileW * 85) / 100,
                          flexDirection: "row",
                        }}
                      >
                        <View
                          style={{
                            width: (mobileW * 45) / 100,
                          }}
                        >
                          <View
                            style={{
                              backgroundColor:
                                item.status == 1 ? "#E6F5E4" : "#FCE8E5",
                              width: (mobileW * 20) / 100,
                              borderColor:
                                item.status == 1
                                  ? Colors.Greentxt
                                  : Colors.cancelsubRed,
                              borderWidth: 1,
                              borderRadius: (mobileW * 1) / 100,
                            }}
                          >
                            {item.status == 1 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.8) / 100,
                                  fontFamily: Font.FontBold,
                                  color: Colors.theme_color,
                                  textAlign: "center",
                                  paddingVertical: (mobileW * 0.5) / 100,
                                }}
                              >
                                {Lang_chg.active[config.language]}
                              </Text>
                            )}
                            {item.status == 2 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.8) / 100,
                                  fontFamily: Font.FontBold,
                                  color: "#D83B60",
                                  textAlign: "center",
                                  paddingVertical: (mobileW * 0.5) / 100,
                                }}
                              >
                                {Lang_chg.expired[config.language]}
                              </Text>
                            )}
                            {item.status == 3 && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.8) / 100,
                                  fontFamily: Font.FontBold,
                                  color: "#D83B60",
                                  textAlign: "center",
                                  paddingVertical: (mobileW * 0.5) / 100,
                                }}
                              >
                                {Lang_chg.cancel_txt[config.language]}
                              </Text>
                            )}
                          </View>
                        </View>
                        <View
                          style={{
                            alignSelf: "center",
                            backgroundColor: Colors.whiteColor,
                            width: (mobileW * 50) / 100,
                          }}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 3.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.ButtonYellow,
                              textAlign: "center",
                              paddingVertical: (mobileW * 0.5) / 100,
                            }}
                          >
                            {item.amount}/Month
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          flexDirection: "row",
                          marginTop: (mobileW * 4) / 100,
                        }}
                      >
                        <View
                          style={{
                            width: (mobileW * 54) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.Grey2,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                            }}
                          >
                            {Lang_chg.customerName[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: "row",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.lightBlck,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}
                          >
                            {this.state.user_name}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}
                      ></View>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          flexDirection: "row",
                          marginTop: (mobileW * 2) / 100,
                        }}
                      >
                        <View
                          style={{
                            width: (mobileW * 54) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.Grey2,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                            }}
                          >
                            {Lang_chg.Purchased_On[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: "row",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.lightBlck,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}
                          >
                            {item.subscription_start_date}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}
                      ></View>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          flexDirection: "row",
                          marginTop: (mobileW * 2) / 100,
                        }}
                      >
                        <View
                          style={{
                            width: (mobileW * 54) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.Grey2,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                            }}
                          >
                            {Lang_chg.renewaldate[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: "row",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.lightBlck,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}
                          >
                            {item.subscription_end_date}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: "center",
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}
                      ></View>
                      {item.status == "1" && (
                        <TouchableOpacity
                          activeOpacity={1}
                          onPress={() =>
                            this.cancel_subcription(item.user_subscription_id)
                          }
                          style={{
                            width: (mobileW * 85) / 100,
                            alignSelf: "center",
                            marginTop: (mobileW * 5) / 100,
                          }}
                        >
                          <Text
                            style={{
                              color: Colors.cancelsubRed,
                              fontFamily: Font.FontBold,
                              fontSize: (mobileW * 3.5) / 100,
                              textDecorationLine: "underline",
                            }}
                          >
                            {Lang_chg.cancleSubscription[config.language]}
                          </Text>
                        </TouchableOpacity>
                      )}
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          alignSelf: "center",
                          height: (mobileW * 1.2) / 100,
                          backgroundColor: Colors.lightGray,
                          marginTop: (mobileW * 7) / 100,
                        }}
                      ></View>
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
                    {Lang_chg.no_subscription_txt[config.language]}
                  </Text>
                </View>
              )}
            </KeyboardAwareScrollView>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
export default SubscriptionHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
});
