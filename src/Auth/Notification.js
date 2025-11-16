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

class Notification extends Component {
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
      user_type: 1,
    };
  }

  componentDidMount = async () => {
    if (config.app_status == 1) {
      this.getNotification(0);
    } else {
      this.setState({ notification_arr: "NA" });
    }

    let result = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("result", result);
    if (result != null) {
      this.setState({ user_type: result.user_type });
    }
  };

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
        consolepro.consolelog("url", url);
        consolepro.consolelog("data", data);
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
              if (
                obj.active_status == 0 ||
                obj.account_active_status == 0 ||
                obj.active_status == "0"
              ) {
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
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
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
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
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
    // =======type 1
    // send by club to player
    if (
      action == "proposal_send_direct" ||
      action == "ask_more_information_by_player_direct" ||
      action == "reschedule_meeting" ||
      action == "accept_meeting"
    ) {
      this.props.navigation.navigate("T_ProposalDetailPlayer", {
        proposal_id: action_id,
        project_id: 0,
        type: 1,
      });
    }
    // when  player send proposal on club's project
    if (
      action == "proposal_send_on_project" ||
      action == "ask_more_information_on_project" ||
      action == "reschedule_meeting_on_project" ||
      action == "accept_meeting_on_project" ||
      action == "rejected_club"
    ) {
      this.props.navigation.navigate("T_SubmitQue", {
        proposal_id: action_id,
        player_id: item.user_id,
      });
    }
    // type==2
    if (
      action == "open_to_negotiate" ||
      action == "ask_more_information_by_me" ||
      action == "ask_more_information_by_me" ||
      action == "counter_offer_letter" ||
      action == "reschedule_meeting_club" ||
      action == "accept_meeting_club"
    ) {
      this.props.navigation.navigate("T_ProposalDetailPlayer", {
        proposal_id: action_id,
        project_id: 0,
        type: 2,
      });
    }

    // if (action == 'video_chat')
    // {
    //     this.props.navigation.navigate('T_VideoCall',{
    //         other_user_id: datajson.other_user_id,
    //         room_id: datajson.room_id,
    //         // proposal_id:this.state.proposal_id,
    //         status: 'income',
    //         token: datajson.token,
    //         video_call_id: datajson.action_id,
    //       });

    // }
  };
  render() {
    return (
      <SafeAreaView style={styles.container}>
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
            width: (mobileW * 90) / 100,
            alignSelf: "center",
            flexDirection: "row",
            marginTop: (mobileW * 2) / 100,
            paddingVertical: (mobileH * 2) / 100,
          }}
        >
          <TouchableOpacity
            onPress={() => this.props.navigation.goBack()}
            style={{ width: (mobileW * 10) / 100 }}
          >
            <Image
              source={localimag.BackArrow}
              style={{
                height: (mobileW * 5) / 100,
                width: (mobileW * 5) / 100,
              }}
            />
          </TouchableOpacity>
          <View style={{ width: (mobileW * 66) / 100 }}>
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
                textAlign: "center",
              }}
            >
              {Lang_chg.notifications_txt[config.language]}
            </Text>
          </View>
          {this.state.notification_arr != "NA" ? (
            <TouchableOpacity
              onPress={() => this.deleteAll(this.state.user_id)}
              style={{
                width: (mobileW * 20) / 100,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 3) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                }}
              >
                {Lang_chg.clear_all[config.language]}
              </Text>
            </TouchableOpacity>
          ) : (
            <View></View>
          )}
        </View>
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
                    onPress={() => {
                      this.onClick(item.action, item.action_id, item);
                    }}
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
                          width: (mobileW * 12) / 100,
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
                          style={{
                            width: (mobileW * 8.5) / 100,
                            height: (mobileW * 8.5) / 100,
                            borderRadius: (mobileW * 8.5) / 100,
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
                        {/* <View style={{ alignItems: 'flex-start', flexDirection: 'row', }}> */}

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
                              width: (mobileW * 70) / 100,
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
                            {/* <View style={{borderBottomWidth:mobileW*0.4/100,borderColor:Colors.DrakPink}}>
                                                        <Text style={{marginTop:mobileW*1/100, fontFamily: Font.FontMedium, color: Colors.DrakPink, fontSize: mobileW * 2.8 / 100,marginBottom:mobileW*0.3/100 }}>{item.message}</Text>
                                                  </View> */}
                          </View>
                          <TouchableOpacity
                            onPress={() =>
                              this.deleteSingle(item.notification_message_id)
                            }
                            style={{
                              alignItems: "center",
                              //    marginTop: mobileH * 0 / 100,
                              //    marginRight: mobileW * 0.3 / 100 ,

                              width: (mobileW * 6) / 100,
                              height: (mobileW * 6) / 100,
                              padding: (mobileW * 2) / 100,
                              alignItems: "center",
                              justifyContent: "center",
                              marginLeft: (mobileW * 3) / 100,
                            }}
                          >
                            <Image
                              source={localimag.cancel}
                              resizeMode="cover"
                              style={{
                                width: (mobileW * 4) / 100,
                                height: (mobileW * 4) / 100,
                                // marginLeft: mobileW * 3 / 100
                                // alignSelf: 'center',
                              }}
                            ></Image>
                          </TouchableOpacity>
                        </View>

                        {/* </View> */}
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
      </SafeAreaView>
    );
  }
}
export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white_color,
  },
});
