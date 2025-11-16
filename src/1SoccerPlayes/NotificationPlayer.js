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
  RefreshControl,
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
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default class NotificationPlayer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user_id: 0,
      profile_pic: "",
      notification_arr: "NA",
      notification_arr1: "NA",
      refresh: false,
      loaddata: true,
      offset: 0,
    };
  }

  componentDidMount() {
    if (config.app_status == 1) {
      this.getNotification(0);
    } else {
      this.setState({ notification_arr: "NA" });
    }
  }

  //-------------------function for get notification-------------------//

  getNotification = async (var1) => {
    let result = await localStorage.getItemString("user_id");
    consolepro.consolelog("result", result);
    if (result != null) {
      let user_id_get = "";
      if (result != null) {
        user_id_get = result;
      }
      this.setState({
        user_id: user_id_get,
      });

      {
        var var2 = 0;
        if (var1 == 1) {
          var2 = 1;
        }
        let url = config.baseURL + "get_notification.php";
        var data = new FormData();
        data.append("user_id", user_id_get);
        // data.append('offset', this.state.offset)
        consolepro.consolelog("data", data);
        consolepro.consolelog("url", url);
        apifuntion
          .postApi(url, data, var2)
          .then((obj) => {
            consolepro.consolelog(obj);

            if (obj.success == "true") {
              consolepro.consolelog("notification_data", obj);
              var notification_arr = obj.notification_arr;
              var notification_count = obj.notification_count;

              consolepro.consolelog(
                "noti_count_1",
                global.notification_count_1
              );

              global.notification_count_1 = notification_count;
              consolepro.consolelog(
                "noti_count_2",
                global.notification_count_1
              );
              this.setState({ loaddata: obj.loadmore });
              if (notification_arr != "NA") {
                if (this.state.offset == 0) {
                  this.setState({
                    notification_arr: notification_arr,
                    notification_arr1: notification_arr,
                    refresh: false,
                    loaddata: obj.loadmore,
                  });
                } else {
                  consolepro.consolelog("offset1", this.state.offset);
                  if (obj.notification_arr != "NA") {
                    let array1 = this.state.notification_arr;
                    let array2 = obj.notification_arr;
                    var newArray = array1.concat(array2);
                    consolepro.consolelog("newArray", newArray);
                    this.setState({
                      notification_arr: newArray,
                      refresh: false,
                      notification_arr1: newArray,
                    });
                  }
                  this.setState({ loaddata: obj.loadmore });
                }
                consolepro.consolelog(
                  "notification_arr",
                  this.state.notification_arr
                );
                if (this.state.notification_arr != "NA") {
                  let data = this.state.notification_arr;
                  this.setState({
                    offset: data.length,
                    refresh: false,
                  });
                }
              } else {
                if (this.state.offset == 0) {
                  this.setState({
                    notification_arr: "NA",
                    notification_arr1: "BA",
                    refresh: false,
                  });
                }
              }
            } else {
              if (obj.account_active_status == 0) {
                config.checkUserDeactivate(this.props.navigation);
                return false;
              }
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
      }
    }
  };
  //-------------------function for pull to reload---------------//

  _onRefresh = async () => {
    if (config.app_status == 1) {
      this.setState({
        loaddata: true,
        offset: 0,
      });
      consolepro.consolelog("_onRefresh", "_onRefresh");
      this.setState({ refresh: true });
      setTimeout(() => {
        this.getNotification(1);
      }, 500);
    }
  };

  //-------------is close to bottom function----------
  isCloseToBottom = (nativeEvent) => {
    const paddingToBottom = 10;
    return (
      nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
      nativeEvent.contentSize.height - paddingToBottom
    );
  };

  //-----------function for load more--------------
  loadmore = () => {
    if (this.state.loaddata == true) {
      this.getNotification(0);
    }
  };

  //----------------function for clear all notifications------------//

  deleteAll = (user_id) => {
    Alert.alert(
      Lang_chg.info[config.language],
      Lang_chg.areyousure_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            consolepro.consolelog("nothing");
          },
          style: "cancel",
        },
        // { text: Lang_chg.YesTxt[config.language], onPress: () => { consolepro.consolelog('nothing') } }
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => {
            this.deleteAllConfirm(user_id);
          },
        },
      ],
      { cancelable: false }
    );
  };

  //----------------function for delete all notification----------------//

  deleteAllConfirm = (user_id) => {
    let url = config.baseURL + "delete_all_notification.php";
    var data = new FormData();
    data.append("user_id", user_id);
    consolepro.consolelog("url", url);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);

        if (obj.success == "true") {
          consolepro.consolelog("notification_data", obj);
          msgProvider.toast(obj.msg[config.language], "center");
          this.setState({
            loaddata: true,
            offset: 0,
          });
          setTimeout(() => {
            this.getNotification(1);
          }, 300);
        } else {
          if (obj.active_status == 0) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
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
  //---------------function for delete single notification----------//

  deleteSingle = (notification_id) => {
    let { user_id } = this.state;
    //alert(notification_id)
    //alert(user_id)
    let url = config.baseURL + "delete_single_notification.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("notification_id", notification_id);
    consolepro.consolelog("url", url);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("notification_data", obj);
          msgProvider.toast(obj.msg[config.language], "center");
          this.setState({
            loaddata: true,
            offset: 0,
          });
          setTimeout(() => {
            this.getNotification(1);
          }, 300);
        } else {
          if (obj.active_status == 0) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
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

  //---------------on click of notification-------------//
  onClick = (action, action_id, item) => {
    consolepro.consolelog("I am in on click of notification");
    consolepro.consolelog({ action, action_id, item });
    consolepro.consolelog("this.state.user_id", this.state.user_id);
    // proposal send by player(Me) direct proposal to club project_id==0 send_by=0
    if (
      action == "ask_more_information" ||
      action == "meeting_scheduled" ||
      action == "meeting_scheduled_by_player_direct" ||
      action == "meeting_rescheduled_by_player_direct" ||
      action == "meeting_scheduled_on_project"
    ) {
      consolepro.consolelog("I am in Proposal_By_Me condition");
      this.props.navigation.navigate("Proposal_By_Me", {
        proposal_id: action_id,
        club_id: item.user_id,
      });
    }
    if (
      action == "proposal_request" ||
      action == "ask_more_information_club" ||
      action == "offer_leetter" ||
      action == "meeting_scheduled_by_club" ||
      action == "meeting_rescheduled_by_club"
    ) {
      this.props.navigation.navigate("ProposalBy_TeamClub", {
        proposal_id: action_id,
        club_id: item.user_id,
      });
    }
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor={Colors.statusbarcolor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        {/* ======================for header============= */}
        <View
          style={{
            backgroundColor: Colors.theme_color,
            height: (mobileH * 9) / 100,
            flexDirection: "row",
            alignItems: "center",
            width: mobileW,
          }}
        >
          {/* =================view=========== */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              activeOpacity={0.7}
            >
              <Image
                source={localimag.back}
                resizeMode="cover"
                style={{
                  width: (mobileW * 4.5) / 100,
                  height: (mobileW * 4.5) / 100,
                  marginLeft: (mobileW * 3) / 100,
                  // alignSelf: 'center',
                }}
              ></Image>
            </TouchableOpacity>
          </View>
          {/* ===========================for text ============== */}
          <View
            style={{
              width: (mobileW * 66) / 100,
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor,
                textAlign: "center",
              }}
            >
              {Lang_chg.notifications[config.language]}
            </Text>
          </View>
          {/* =====================for icon */}
          {this.state.notification_arr != "NA" && (
            <TouchableOpacity
              onPress={() => this.deleteAll(this.state.user_id)}
              style={{
                width: (mobileW * 20) / 100,
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 3.3) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                  textAlign: "center",
                }}
              >
                {Lang_chg.clear_all[config.language]}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ===================header end=============== */}
        <View
          style={{
            alignItems: "center",
            borderTopRightRadius: (mobileW * 4) / 100,
            borderTopLeftRadius: (mobileW * 4) / 100,
            backgroundColor: Colors.whiteColor,
            height: mobileH,
          }}
        >
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              paddingBottom: (mobileH * 30) / 100,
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
            {this.state.notification_arr != "NA" ? (
              <FlatList
                style={{ marginTop: (mobileH * 1) / 100 }}
                data={this.state.notification_arr}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                  <View>
                    <TouchableOpacity
                      onPress={() =>
                        this.onClick(item.action, item.action_id, item)
                      }
                      style={{
                        width: mobileW,
                        paddingHorizontal: (mobileW * 2) / 100,
                        backgroundColor: Colors.whiteColor,
                        paddingVertical: (mobileH * 1.5) / 100,
                        marginTop: (mobileW * 1) / 100,
                        justifyContent: "center",
                        alignItems: "center",
                        alignSelf: "center",
                      }}
                    >
                      <View
                        style={{
                          alignItems: "flex-start",
                          flexDirection: "row",
                          alignSelf: "center",
                          justifyContent: "center",
                        }}
                      >
                        <View
                          style={{
                            paddingRight: (mobileW * 3) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <Image
                            onError={() => {
                              consolepro.consolelog("error");
                              var arr = this.state.notification_arr;
                              arr[index].image = null;
                              this.setState({
                                notification_arr: arr,
                              });
                            }}
                            resizeMode="contain"
                            style={{
                              width: (mobileW * 8.5) / 100,
                              height: (mobileW * 8.5) / 100,
                              borderRadius: (mobileW * 15) / 100,
                            }}
                            source={
                              item.image != null
                                ? { uri: config.img_url + item.image }
                                : localimag.userplaceholder
                            }
                          ></Image>
                        </View>
                        <View>
                          <View
                            style={{
                              flexDirection: "row",
                              width: (mobileW * 79) / 100,
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <View
                              style={{
                                alignItems: "flex-start",
                                flexDirection: "row",
                              }}
                            >
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.lightBlck,
                                  fontSize: (mobileW * 3.5) / 100,
                                }}
                              >
                                {item.name}
                              </Text>
                              {/* <Image style={{width:mobileW*4/100, height:mobileW*4/100,  }} resizeMode='cover' source={item.chech}></Image> */}
                            </View>
                            <View style={{ alignItems: "flex-end" }}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  fontSize: (mobileW * 2.7) / 100,
                                }}
                              >
                                {item.noti_date_time}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              alignItems: "flex-start",
                              flexDirection: "row",
                            }}
                          >
                            <View
                              style={{
                                flexDirection: "row",
                                width: (mobileW * 79) / 100,
                                justifyContent: "space-between",
                              }}
                            >
                              <View
                                style={{
                                  alignItems: "flex-start",
                                  width: (mobileW * 69) / 100,
                                }}
                              >
                                <Text
                                  style={{
                                    marginTop: (mobileW * 1) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.Grey2,
                                    fontSize: (mobileW * 3) / 100,
                                  }}
                                >
                                  {item.message}
                                </Text>
                              </View>
                              <TouchableOpacity
                                onPress={() =>
                                  this.deleteSingle(
                                    item.notification_message_id
                                  )
                                }
                                style={{
                                  alignItems: "flex-end",
                                  marginTop: (mobileH * 0) / 100,
                                  //    marginRight: mobileW * 0.3 / 100
                                }}
                              >
                                <Image
                                  source={localimag.cancel}
                                  resizeMode="cover"
                                  style={{
                                    width: (mobileW * 3) / 100,
                                    height: (mobileW * 3) / 100,
                                    // marginLeft: mobileW * 3 / 100
                                    // alignSelf: 'center',
                                  }}
                                ></Image>
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>

                      {/* <View style={{ width: mobileW, borderBottomWidth: 0.5, borderBottomColor: Colors.border_color,backgroundColor:Colors.border_color, alignSelf: 'center', }} /> */}
                    </TouchableOpacity>
                    {/* line */}
                    <View
                      style={{
                        width: (mobileW * 100) / 100,
                        height: 1,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 1) / 100,
                        alignSelf: "center",
                      }}
                    ></View>
                  </View>
                )}
              />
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
                  {Lang_chg.empthynotif[config.language]}
                </Text>
              </View>
            )}
          </KeyboardAwareScrollView>
        </View>
      </SafeAreaView>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: Colors.theme_color,
  },
});
