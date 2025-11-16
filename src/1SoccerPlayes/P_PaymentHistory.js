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

export default class P_PaymentHistory extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user_id: 0,
      historyArr: "NA",
      refresh: false,
      loaddata: true,
      offset: 0,
      loading: 0,
    };
  }

  componentDidMount() {
    if (config.app_status == 1) {
      this.getPaymentHistry(0);
    } else {
      this.setState({ historyArr: "NA" });
    }
  }
  getPaymentHistry = async (page) => {
    let result = await localStorage.getItemString("user_id");
    consolepro.consolelog("result", result);
    if (result != null) {
      var user_id_get = "";
      if (result != null) {
        user_id_get = result;
      }
    }
    let url =
      config.baseURL + "get_chat_transfer_history.php?user_id=" + user_id_get;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false, loading: 1 });
          if (obj.chat_transfer_arr != "NA") {
            this.setState({ historyArr: obj.chat_transfer_arr });
          } else {
            this.setState({ historyArr: "NA" });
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
        this.getPaymentHistry(1);
      }, 500);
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
              {Lang_chg.PaymentHistory[config.language]}
            </Text>
          </View>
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
            {this.state.historyArr != "NA" && (
              <FlatList
                style={{ marginTop: (mobileH * 1) / 100 }}
                data={this.state.historyArr}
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
                            alignSelf: "flex-start",
                          }}
                        >
                          <Image
                            onError={() => {
                              consolepro.consolelog("error");
                              var arr = this.state.historyArr;
                              arr[index].image = null;
                              this.setState({
                                historyArr: arr,
                              });
                            }}
                            style={{
                              width: (mobileW * 8.5) / 100,
                              height: (mobileW * 8.5) / 100,
                              borderRadius: (mobileW * 15) / 100,
                            }}
                            source={
                              item.recruiter_image != null
                                ? { uri: config.img_url + item.recruiter_image }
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
                                {item.recruiter_name}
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
                                {item.updatetime_get}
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
                                alignItems: "flex-start",
                                width: (mobileW * 80) / 100,
                              }}
                            >
                              <Text
                                style={{
                                  marginTop: (mobileW * 1) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  fontSize: (mobileW * 3) / 100,
                                }}
                              >
                                {Lang_chg.amount_transferd[config.language]}: $
                                {item.amount}
                              </Text>
                              <Text
                                style={{
                                  marginTop: (mobileW * 1) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  fontSize: (mobileW * 3) / 100,
                                }}
                              >
                                {Lang_chg.transaction_id}: {item.transaction_id}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>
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
            )}
            {this.state.loading == 1 && this.state.historyArr == "NA" && (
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
                  {Lang_chg.emptypaymentH[config.language]}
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
