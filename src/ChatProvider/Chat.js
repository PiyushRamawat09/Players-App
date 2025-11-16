import React, { Component } from "react";
import {
  Text,
  View,
  Image,
  Platform,
  Modal,
  Alert,
  StyleSheet,
  FlatList,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  Linking,
  BackHandler,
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
  Cameragallery,
  mediaprovider,
  firebaseprovider,
  notification,
} from "../Provider/utilslib/Utils";
import firebase from "./Config1";
import Firebase from "firebase";
import ImagePicker from "react-native-image-picker/lib/commonjs";
import DeviceInfo from "react-native-device-info";
import LinearGradient from "react-native-linear-gradient";
global.userChatIdGlobal = "";
global.blockinbox = "no";
global.messagedata = [];
export default class Chat extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalVisible: false,
      optionmsg: "",
      data1: [],
      user_id: "",
      chatmsg: "",
      other_user_name: "",
      data: this.props.route.params.chatdata,
      name: "",
      message_type: "text",

      filePath: {},
      messages: [],
      isVisible: false,
      modalVisible: false,
      fileData: "",
      fileUri: "",
      user_image: "",
      imgBlob: "",
      isConnected: true,
      loading: false,
      behavior: "position",
      bottom: 0,
      block_status: "no",
      blocked_by_other_user: "no",
      online_status: false,
      notch: false,
      newpad: true,
      document: "",
      user_type: "",
      pay_modal: false,
      acceptStatus: false,
      counter_offer_modal: false,
      CostFeeModal: false,
      sendCostFeeModal: false,
      cost_fee: "",

      // --------api va----------
      status: "", //0=pending,1=accept,2=reject
      rejected_by: "", //1-player or club 2-recruiter
      accepted_by: "", //1-player or club 2-recruiter
      counter_price: "",
      send_price: "",
      amount: "",
      transfer_detail_arr: "NA",
      earning_id: 0,
      counter_offer: "",
      counter_status: 0,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
    this.getmessagedata();
    this.show_user_message_chat = this.show_user_message_chat.bind(this);
  }
  componentDidMount() {
    var hasNotch = DeviceInfo.hasNotch();
    consolepro.consolelog("notch", hasNotch);
    this.setState({ notch: hasNotch });
    this.getmessagedata();
    this.get_cost_fee_status();
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  get_chat_transfer_price_details = async (user_id, earning_id, user_type) => {
    let url =
      config.baseURL +
      "get_chat_transfer_price.php?user_id=" +
      user_id +
      "&earning_id=" +
      earning_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

          this.setState({ refresh: false });
          var transfer_detail_arr = obj.transfer_detail_arr;

          this.setState({
            transfer_detail_arr: transfer_detail_arr,
            status: transfer_detail_arr.status, //0=pending,1=accept,2=reject
            rejected_by: transfer_detail_arr.rejected_by, //1-player or club 2-recruiter
            accepted_by: transfer_detail_arr.accepted_by, //1-player or club 2-recruiter
            counter_price: transfer_detail_arr.counter_price,
            send_price: transfer_detail_arr.send_price,
            amount: transfer_detail_arr.amount,
            counter_status: transfer_detail_arr.counter_status,
          });

          if (user_type == 1 || user_type == 2) {
            this.setState({
              pay_modal: true,
            });
          }
          if (user_type == 3) {
            this.setState({
              CostFeeModal: true,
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
  get_cost_fee_status = async (page) => {
    let user_arr = await localStorage.getItemObject("user_arr");
    this.setState({
      user_type: user_arr.user_type,
    });

    let url =
      config.baseURL +
      "get_cost_fee_status.php?user_id=" +
      user_arr.user_id +
      "&other_user_id=" +
      this.state.data.other_user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("get_cost_fee_status.php obj", obj);
          this.setState({ earning_id: obj.earning_id });
          if (obj.earning_id != 0) {
            this.get_chat_transfer_price_details(
              user_arr.user_id,
              obj.earning_id,
              user_arr.user_type
            );
          } else {
            this.setState({
              status: "", //0=pending,1=accept,2=reject
              rejected_by: "", //1-player or club 2-recruiter
              accepted_by: "", //1-player or club 2-recruiter
              counter_price: "",
              send_price: "",
              amount: "",
              transfer_detail_arr: "NA",
            });

            if (user_arr.user_type == 3) {
              this.setState({
                CostFeeModal: true,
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

  OpenDoc = (name) => {
    consolepro.consolelog("iamopendoc", name);
    if (name != null) {
      var docurl = config.img_url3 + name;
      consolepro.consolelog({ docurl });
      Linking.openURL(docurl).catch((err) => alert("Please contact to admin"));
    }
  };
  getmessagedata = async () => {
    var userdata = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("getmessagedata");
    consolepro.consolelog("userdata.name", userdata.name);

    this.setState({ user_id: userdata.user_id, name: userdata.name });

    var data = this.state.data;
    consolepro.consolelog("data", data);
    var other_user_id = data.other_user_id;

    var inbox_id_me = "u_" + other_user_id;
    var inbox_id_other = "u_" + userdata.user_id;

    // var item_id = data.item_id;
    consolepro.consolelog("other_user_id", other_user_id);
    // consolepro.consolelog('item_id',item_id);
    consolepro.consolelog("firebaseprovider", FirebaseUserJson);
    var inbox_count = FirebaseUserJson.findIndex(
      (x) => x.user_id == other_user_id
    );
    consolepro.consolelog("chat name inbox count before", inbox_count);
    if (inbox_count >= 0) {
      consolepro.consolelog("chat name inbox count", inbox_count);
      var jsonData = FirebaseUserJson[inbox_count];
      consolepro.consolelog("jsonData", jsonData);
      if (jsonData.name != "NA") {
        consolepro.consolelog("onlineStatus", jsonData.onlineStatus);
        this.setState({
          name: jsonData.name,
          online_status: jsonData.onlineStatus,
        });

        // if (userProvider.getMe().user_type == 'user') {
        //   $('#chat_name').attr("onclick","redirectChefProfile("+other_user_id+")");
        // }
      } else {
        this.setState({ name: "Chat" });
      }
    } else {
      this.setState({ name: "Chat" });
    }

    var blockinbox = data.block_status;
    if (FirebaseInboxJson.length > 0) {
      var find_inbox_index2 = FirebaseInboxJson.findIndex(
        (x) => x.user_id == other_user_id
      );
      consolepro.consolelog("find_inbox_index", find_inbox_index2);

      if (find_inbox_index2 >= 0) {
        let myinboxdata = FirebaseInboxJson[find_inbox_index2];
        consolepro.consolelog("myinboxdatablock", myinboxdata.block_status);
        blockinbox = myinboxdata.block_status;
        this.setState({ block_status: blockinbox });
      }
    }

    this.show_user_message_chat();
  };
  sendmessagebtn = async () => {
    consolepro.consolelog("sendmessagebtn");

    let messageType = "text";
    let message = this.state.chatmsg;
    consolepro.consolelog("message", message);
    this.chatmsg.clear();
    this.setState({ chatmsg: "" });
    if (message.trim().length <= 0) {
      msgProvider.toast(msgText.emptyMessage[config.language], "center");
      return false;
    }
    this.sendmessagecallbtn(messageType, message);
  };
  sendmessagecallbtn = async (messageType, message) => {
    let userdata = await localStorage.getItemObject("user_arr");
    let data1 = this.state.data;
    var user_id = userdata.user_id;
    var other_user_id = data1.other_user_id;
    var chat_type = "Item_chat";
    var user_id_send = "u_" + user_id;
    var other_user_id_send = "u_" + other_user_id;
    var inbox_id_me = "u_" + other_user_id;
    var inbox_id_other = "u_" + user_id;
    consolepro.consolelog("inbox_id", inbox_id_me);
    consolepro.consolelog("inbox_id_other", inbox_id_other);
    //---------------------- this code for create inbox in first time -----------
    consolepro.consolelog("FirebaseInboxJsonChck", FirebaseInboxJson);
    consolepro.consolelog("other_user_id", other_user_id);
    consolepro.consolelog("FirebaseInboxJsonChck", FirebaseInboxJson);
    consolepro.consolelog("Firebaseuserjson 151", FirebaseUserJson);

    if (FirebaseUserJson.length > 0) {
      var find_inbox_index2 = FirebaseUserJson.findIndex(
        (x) => x.user_id == other_user_id
      );
      consolepro.consolelog("find_inbox_index", find_inbox_index2);

      if (find_inbox_index2 != -1) {
        if ("myInbox" in FirebaseUserJson[find_inbox_index2]) {
          let myinbox2 = FirebaseUserJson[find_inbox_index2].myInbox;
          if (myinbox2 != undefined) {
            //  myinbox=myinbox.findIndex(x => x.user_id == other_user_id)
            consolepro.consolelog("myinbox2", myinbox2);
            if (inbox_id_other in myinbox2) {
              let myinboxdata = myinbox2[inbox_id_other];

              consolepro.consolelog("inbox_id_me", inbox_id_me);
              consolepro.consolelog("inbox_id_other", inbox_id_other);
              blockinbox = myinboxdata.block_status;
            }
          }
        }
      }
    }
    var find_inbox_index = FirebaseInboxJson.findIndex(
      (x) => x.user_id == other_user_id
    );
    consolepro.consolelog("find_inbox_index chat", find_inbox_index);
    consolepro.consolelog("other_user_id chat", other_user_id);
    if (find_inbox_index == -1) {
      var jsonUserDataMe = {
        count: 0,
        lastMessageType: "",
        lastMsg: "",
        user_id: other_user_id,
        typing_status: "no",
        block_status: "no",
        user_type: "",
        lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
      };

      var jsonUserDataother = {
        count: 0,
        lastMessageType: "",
        lastMsg: "",
        user_id: user_id,
        typing_status: "no",
        block_status: "no",
        user_type: "",
        lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
      };

      firebaseprovider.UpdateUserInboxMe(
        user_id_send,
        inbox_id_me,
        jsonUserDataMe
      );
      if (blockinbox == "no") {
        firebaseprovider.UpdateUserInboxOther(
          other_user_id_send,
          inbox_id_other,
          jsonUserDataother
        );
      }

      //  consolepro.consolelog('FirebaseUserJson',FirebaseUserJson);
    }
    //---------------------- this code for create inbox in first time end -----------

    //---------------------- this code for send message to both -----------
    var messageIdME = "u_" + user_id + "__u_" + other_user_id;
    var messageIdOther = "u_" + other_user_id + "__u_" + user_id;
    var senderId = user_id;
    var inputId = "xyz";
    // var timestamp = new Date().getTime();
    var messageJson = {
      message: message,
      messageType: messageType,
      senderId: senderId,
      timestamp: Firebase.database.ServerValue.TIMESTAMP,
    };

    // this.chatmsg.clear();

    firebaseprovider.SendUserMessage(
      messageIdME,
      messageJson,
      messageType,
      inputId
    );
    if (this.state.block_status == "no") {
      if (blockinbox == "no") {
        firebaseprovider.SendUserMessage(
          messageIdOther,
          messageJson,
          messageType,
          inputId
        );
      }
    }
    //---------------------- this code for send message to both end -----------

    //----------------update user inbox----------------------------
    var jsonUserDataMe = {
      count: 0,
      lastMessageType: messageType,
      lastMsg: message,
      lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
    };

    firebaseprovider.UpdateUserInboxMe(
      user_id_send,
      inbox_id_me,
      jsonUserDataMe
    );

    var user_id_me = userdata.user_id;
    var chat_room_id = other_user_id;
    this.chatRoomIdUpdate(user_id_me, chat_room_id);

    //------------------------- get other user inbox -------------------
    setTimeout(() => {
      consolepro.consolelog("other_user_id_send", other_user_id_send);
      consolepro.consolelog("user_id_send", user_id_send);
      var count_new = 0;
      var query = firebase
        .database()
        .ref("users/" + other_user_id_send + "/myInbox/" + inbox_id_other);
      consolepro.consolelog("query", query);
      query.once("value", (data) => {
        consolepro.consolelog("chat_data", data.toJSON());
        //consolepro.consolelog('user inbox data', data.val().count);
        var count_old = data.val() == null ? 0 : data.val().count;
        consolepro.consolelog("count_old_check", count_old);
        count_new = parseInt(count_old) + 1;

        var jsonUserDataOther = {
          count: count_new,
          lastMessageType: messageType,
          lastMsg: message,
          lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
        };
        // alert("dddd");
        consolepro.consolelog("jsonUserDataOther", jsonUserDataOther);
        consolepro.consolelog("blockinbox", blockinbox);
        if (blockinbox == "no") {
          firebaseprovider.UpdateUserInboxOther(
            other_user_id_send,
            inbox_id_other,
            jsonUserDataOther
          );
        }
      });
    }, 500);
    //---------------------- send message notifications ----------------
    var title = config.appname;
    var message_send = message;
    var SenderName = userdata.name;
    if (
      messageType != "text" &&
      messageType != "location" &&
      messageType != "file"
    ) {
      message_send = SenderName + " sent: " + messageType;
    } else {
      message_send = SenderName + " " + message_send;
    }

    var other_user_id = chat_room_id;
    consolepro.consolelog("other_user_id_noti", other_user_id);
    var message_noti = message_send;
    var action_json = {
      user_id: user_id_me,
      other_user_id: other_user_id,
      chat_type: chat_type,
      image: userdata.image,
      action_id: 0,
      action: "chat_single",
      // action_id : user_id_me,
      SenderName: SenderName,
    };
    // alert(user_id_me);
    consolepro.consolelog({ action_json });
    // return false
    if (blockinbox == "no") {
      this.sendNotificationSignle(
        title,
        message_noti,
        action_json,
        other_user_id
      );
    }
    //---------------------- send message notifications end----------------
  };
  sendNotificationSignle = async (
    title,
    message,
    action_json,
    user_id_member
  ) => {
    let userdata = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("sendNotificationSignle action_json", action_json);
    consolepro.consolelog("sendNotificationSignle message", message);
    consolepro.consolelog(
      "sendNotificationSignle user_id_member",
      user_id_member
    );

    consolepro.consolelog("update delete_flag", user_id_member);
    consolepro.consolelog(
      "sendNotificationSignle FirebaseUserJson",
      FirebaseUserJson
    );
    var user_check_inbox = FirebaseUserJson.findIndex(
      (x) => x.user_id == user_id_member
    );
    consolepro.consolelog("user_check_inbox subuser", user_check_inbox);
    if (user_check_inbox >= 0) {
      consolepro.consolelog(
        "FirebaseUserJson subuser",
        FirebaseUserJson[user_check_inbox]
      );
      var player_id_get = FirebaseUserJson[user_check_inbox].player_id;
      var chat_room_id_get = FirebaseUserJson[user_check_inbox].chat_room_id;
      var notification_status =
        FirebaseUserJson[user_check_inbox].notification_status;

      consolepro.consolelog(
        "chat_room_id_get",
        chat_room_id_get + "//" + chat_room_id_get
      );
      consolepro.consolelog(
        "player_id_get",
        user_id_member + "//" + player_id_get
      );
      consolepro.consolelog("notification_status", notification_status);

      if (notification_status == 1) {
        var user_id_me = userdata.user_id;
        consolepro.consolelog(
          "chat_room_id_get",
          chat_room_id_get + "!=" + user_id_me
        );
        // if(chat_room_id_get != user_id_me){
        if (player_id_get != "no" && player_id_get != "123456") {
          var player_id_arr = [];
          player_id_arr.push(player_id_get);
          consolepro.consolelog("player_id_arr", player_id_arr);

          if (player_id_arr.length > 0) {
            consolepro.consolelog("vikas slonakfsdsend notihd");
            notification.Chatnotificationfunction(
              message,
              action_json,
              player_id_get,
              title
            );
          }
          // }
        }
      }
    }
  };
  chatRoomIdUpdate = (user_id, other_user_id) => {
    consolepro.consolelog("chatRoomIdUpdate user_id", user_id);
    consolepro.consolelog("chatRoomIdUpdate other_user_id", other_user_id);
    var id = "u_" + user_id;
    var jsonUserDataMe = {
      chat_room_id: other_user_id,
    };
    firebaseprovider.CreateUser(id, jsonUserDataMe);
  };
  myInboxCountZeroChat = () => {
    consolepro.consolelog("myInboxCountZeroChat");
    var data = this.state.data;
    var user_id = this.state.user_id;
    var other_user_id = data.other_user_id;
    var user_id_send = "u_" + user_id;
    var other_user_id_send = "u_" + other_user_id;

    var jsonUserDataOther = {
      count: 0,
      user_id: other_user_id,
    };
    firebaseprovider.UpdateUserInboxOther(
      user_id_send,
      other_user_id_send,
      jsonUserDataOther
    );
  };

  show_user_message_chat = () => {
    //  var messagedata=[]
    var other_user_id = this.state.data.other_user_id;
    var find_inbox_index = FirebaseInboxJson.findIndex(
      (x) => x.user_id == other_user_id
    );
    consolepro.consolelog(
      "find_inbox_index chatshow_user_message_chat",
      find_inbox_index
    );
    consolepro.consolelog(
      "other_user_id chatshow_user_message_chat",
      other_user_id
    );
    if (find_inbox_index >= 0) {
      consolepro.consolelog("inboxfinguser");
      this.myInboxCountZeroChat();
    }

    consolepro.consolelog("show_user_message");

    // var userdata= await localStorage.getItemObject('user_arr');
    var data = this.state.data;
    var user_id = this.state.user_id;
    var other_user_id = data.other_user_id;
    // var item_id = data.item_id;
    var chat_type = "Item_chat";

    var userChatId = "u_" + user_id + "__u_" + other_user_id;
    if (userChatIdGlobal == "") {
      userChatIdGlobal = userChatId;
    }
    consolepro.consolelog("userChatIdGlobal", userChatIdGlobal);
    var queryOff = firebase.database().ref("message/").child(userChatIdGlobal);
    queryOff.off("child_added");
    queryOff.off("child_changed");
    // alert('userChatId======'+userChatId);
    var image_index_me = 0;
    var image_index_other = 0;
    userChatIdGlobal = userChatId;
    var query = firebase
      .database()
      .ref("message/" + userChatId)
      .orderByChild("timestamp");
    query.on("child_added", (data) => {
      consolepro.consolelog("message child_added chat all data", data.toJSON());
      // LoadingEnd();

      var msgKey = data.key;
      var message = data.val().message;
      var messageType = data.val().messageType;
      var senderId = data.val().senderId;
      var timestamp = data.val().timestamp;
      var lastMsgTime = firebaseprovider.convertTimeAllFormat(
        timestamp,
        "date_time_full"
      );
      var messageDataShow = "";
      consolepro.consolelog("senderId", senderId);
      consolepro.consolelog("user_id", user_id);

      if (senderId == user_id) {
        consolepro.consolelog("senderId", senderId);

        if (messageType == "text") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "location") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "image") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "file") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        }
      } else {
        if (messageType == "text") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "location") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "image") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        } else if (messageType == "file") {
          var messageJson = {
            name: message,
            userid: senderId,
            messageType: messageType,
            time: lastMsgTime,
          };
          consolepro.consolelog("messageJoson", messageJson);
          let data6 = this.state.data1;
          data6.push(messageJson);
          this.setState({ data1: data6 });
        }
      }
      consolepro.consolelog("this.state.data1", this.state.data1);
    });
    consolepro.consolelog("enndshowfunction");
  };
  senduserreport = async () => {
    let userdata = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("userdata", userdata);
    let user_id = userdata.user_id;
    let data = this.state.data;
    var other_user_id = data.other_user_id;
    this.setState({ modalVisible: false });

    consolepro.consolelog({ user_id, other_user_id });
    this.props.navigation.navigate("ChatReport", {
      other_user_id: other_user_id,
      report_type: 2,
    });
  };
  ClearChatConfirm = async () => {
    let userdata = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("userdata", userdata);
    let data = this.state.data;
    var user_id = userdata.user_id;
    var other_user_id = data.other_user_id;
    // var item_id = data.item_id;
    var chat_type = "Item_chat";

    var messageIdME = "u_" + user_id + "__u_" + other_user_id;
    var id = "u_" + user_id;
    var otherid = "u_" + other_user_id;
    let jsonUsesadsssfrData = {};

    firebase
      .database()
      .ref()
      .child("message" + "/" + messageIdME + "/")
      .remove();
    // messagedata=[]
    this.setState({ data1: [], modalVisible: false });
    let jsonUserData = {};

    var jsonUserDataMe = {
      count: 0,
      lastMessageType: "",
      lastMsg: "",
      lastMsgTime: "",
      user_id: other_user_id,
    };
    var user_id_send = "u_" + user_id;
    var other_user_id_send = "u_" + other_user_id;
    var inbox_id_me = "u_" + other_user_id;

    firebaseprovider.UpdateUserInboxMe(
      user_id_send,
      inbox_id_me,
      jsonUserDataMe
    );
    firebaseprovider.getMyInboxAllData();
  };
  btnOpneImageOption = (index) => {
    const options = {
      title: Lang_chg.ChooseMedia[config.language],
      takePhotoButtonTitle: Lang_chg.MediaCamera[config.language],
      chooseFromLibraryButtonTitle: Lang_chg.Mediagallery[config.language],
      cancelButtonTitle: Lang_chg.cancelmedia[config.language],
      storageOptions: {
        skipBackup: true,
        path: "images",
      },
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 0.8,
    };

    ImagePicker.showImagePicker(options, (response) => {
      consolepro.consolelog("Response = ", response);

      if (response.didCancel) {
        consolepro.consolelog("User cancelled image picker");
      } else if (response.error) {
        consolepro.consolelog("ImagePicker Error: ", response.error);
      } else if (response.customButton) {
        consolepro.consolelog(
          "User tapped custom button: ",
          response.customButton
        );
      } else {
        this.setState({
          filePath: response,
          fileData: response.data,
          fileUri: response.uri,
          imagedata: true,
          camraon: true,
          loading: true,
          profileimagehide: true,
          openDate: false,
        });
        let user_id = this.state.user_id;
        consolepro.consolelog("this.state.fileUri", response.uri);
        var url = config.baseURL + "chat_file_upload.php";
        var data = new FormData();
        data.append("user_id", user_id);
        data.append("file_type", "image");
        data.append("image", {
          uri: response.uri,
          type: "image/jpg", // or photo.type
          name: "image.jpg",
        });
        consolepro.consolelog("url", url);
        consolepro.consolelog("data", data);
        apifuntion
          .postApi(url, data)
          .then((obj) => {
            consolepro.consolelog("obj", obj);
            if (obj.success == "true") {
              this.setState({ bottom: 0, loading: false });
              this.sendmessagecallbtn("image", obj.image);
            } else {
              this.setState({ loading: false });
              msgProvider.alert(
                msgTitle.information[config.language],
                obj.msg[config.language],
                false
              );
              return false;
            }
          })
          .catch((error) => {
            consolepro.consolelog("error", error);
            msgProvider.alert(
              msgTitle.server[config.language],
              msgText.servermessage[config.language],
              false
            );
          });
      }
    });
  };
  permmissionclearchat = () => {
    Alert.alert(
      //This is title
      Lang_chg.Confirm[config.language],
      //This is body text
      Lang_chg.chatclearpopup[config.language],
      [
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => this.ClearChatConfirm(),
        },
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog("No Pressed"),
          style: "cancel",
        },
      ],
      { cancelable: false }
      //on clicking out side, Alert will not dismiss
    );
  };

  //----------function for block unblock--------------//
  block_unblock = () => {
    consolepro.consolelog("i am in block unblock user");
    var data = this.state.data;
    var blockstatus = this.state.block_status;
    consolepro.consolelog("blockstatus", blockstatus);
    if (blockstatus == "no") {
      this.permmissionsendblock();
    } else {
      this.permmissionsendunblock();
    }
  };

  //--------permission for block user------------//
  permmissionsendblock = () => {
    Alert.alert(
      Lang_chg.Confirm[config.language],
      Lang_chg.block_permission[config.language],
      [
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => {
            this.block_unblock_user_final();
          },
        },
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            this.setState({ modalVisible: false });
            consolepro.consolelog("No Pressed");
          },
          style: "cancel",
        },
      ],
      { cancelable: false }
      //on clicking out side, Alert will not dismiss
    );
  };

  //--------permission for unblock user------------//
  permmissionsendunblock = () => {
    Alert.alert(
      Lang_chg.Confirm[config.language],
      Lang_chg.unblock_permission[config.language],
      [
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => {
            this.block_unblock_user_final();
          },
        },
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            this.setState({ modalVisible: false });
            consolepro.consolelog("No Pressed");
          },
          style: "cancel",
        },
      ],
      { cancelable: false }
    );
  };

  //-------block_unblock_user_final-------------//

  block_unblock_user_final = () => {
    consolepro.consolelog("I am in block_unblock_user_final");
    var data = this.state.data;
    consolepro.consolelog({ data });
    var other_user_id = data.other_user_id;
    var blockstatus = this.state.block_status;
    consolepro.consolelog({ blockstatus });
    consolepro.consolelog({ other_user_id });
    consolepro.consolelog("I user id...", this.state.user_id);

    var status = "no";
    if (blockstatus == "no") {
      status = "yes";
    } else {
      status = "no";
    }
    consolepro.consolelog({ status });
    this.setState({
      modalVisible: false,
      block_status: status,
    });
    firebaseprovider.blockuserfunction(
      this.state.user_id,
      other_user_id,
      status
    );
  };
  counter_offer = async () => {
    let counter_offer = this.state;
    consolepro.consolelog("counter_offer4343", counter_offer);
    let user_id_get = await localStorage.getItemString("user_id");

    let url = config.baseURL + "player_send_counter_price.php";
    var data = new FormData();
    data.append("user_id", user_id_get);
    data.append("earning_id", this.state.earning_id);
    data.append("counter_price", this.state.counter_offer);

    consolepro.consolelog("dataaa234", data);
    consolepro.consolelog("url", url);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);
        if (obj.success == "true") {
          this.setState({ counter_offer_modal: false });
          this.get_cost_fee_status();
          //this.pay_cost_fee();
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
  send_cost_fee = async () => {
    let cost_fee = this.state.cost_fee;
    consolepro.consolelog("cost_fee", cost_fee);
    let user_id_get = await localStorage.getItemString("user_id");

    if (cost_fee.trim().length <= 0) {
      msgProvider.toast(msgText.emptycostFee[config.language], "center");
      return false;
    }
    let url = config.baseURL + "send_cost_fee.php";
    var data = new FormData();
    data.append("user_id", user_id_get);
    data.append("other_user_id", this.state.data.other_user_id);
    data.append("send_price", cost_fee);

    consolepro.consolelog("dataaa", data);
    consolepro.consolelog("url", url);

    apifuntion
      .postApi(url, data)
      .then((obj) => {
        if (obj.success == "true") {
          this.setState({ sendCostFeeModal: false });
          this.get_cost_fee_status();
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
  accept_reject = (status) => {
    let { user_id, earning_id } = this.state;
    consolepro.consolelog({ user_id, earning_id });

    let url = config.baseURL + "accept_reject_chat_transfer_price.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("earning_id", earning_id);
    data.append("status", status);

    consolepro.consolelog("dataaa", data);
    consolepro.consolelog("url", url);

    apifuntion
      .postApi(url, data)
      .then((obj) => {
        if (obj.success == "true") {
          this.get_cost_fee_status();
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
  pay_cost_fee = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let {
      amount,
      send_price,
      counter_price,
      accepted_by,
      earning_id,
    } = this.state;
    let payable_amount = 0;
    consolepro.consolelog({
      amount,
      send_price,
      counter_price,
      accepted_by,
      earning_id,
    });
    if (accepted_by == 1) {
      payable_amount = send_price;
    }
    if (accepted_by == 2) {
      payable_amount = counter_price;
    }

    var data = new FormData();
    data.append("user_id", user_id);
    data.append("other_user_id", this.state.data.other_user_id);
    data.append("amount", payable_amount);
    data.append("earning_id", earning_id);

    consolepro.consolelog("dataaa", data);

    this.props.navigation.navigate("Add_card", {
      subcription_arr: data,
      pagenev: 2,
      amount: payable_amount,
    });

    //    consolepro.consolelog('url', url)

    //    apifuntion.postApi(url, data).then((obj) => {
    //     consolepro.consolelog('pay.php obj',obj)
    //      if (obj.success == 'true') {

    //           this.get_cost_fee_status()
    //      }
    //      else{
    //        if (obj.active_status == 0 || obj.account_active_status==0) {
    //         setTimeout(() => {
    //           config.checkUserDeactivate(this.props.navigation)
    //         }, 300);
    //         return false;
    //        } else {
    //          setTimeout(() => {
    //            msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //          }, 300);

    //       }
    //      return false;
    //   }

    //    }).catch((err) => {

    //      consolepro.consolelog('err', err);

    //    });
  };
  //------for chat design start ---------------------
  chatrenderdata = () => {
    return (
      <TouchableOpacity
        style={styles.container}
        activeOpacity={1}
        onPress={() => {
          Keyboard.dismiss();
        }}
      >
        <SafeAreaView style={styles.container}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* -----for player/club modal------ */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.counter_offer_modal}
            onRequestClose={() => {
              this.setState({ counter_offer_modal: false });
            }}
          >
            <View style={{ flex: 1 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.theme_color }}
              />
              <StatusBar
                hidden={false}
                StatusBarStyle="light-content"
                backgroundColor={Colors.theme_color}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  flex: 1,
                  backgroundColor: "#00000090",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={[
                    {
                      alignSelf: "center",
                      backgroundColor: Colors.whiteColor,
                      height: (mobileW * 60) / 100,
                      width: (mobileW * 70) / 100,
                      borderRadius: (mobileW * 5) / 100,
                    },
                  ]}
                >
                  <View
                    style={{
                      width: "100%",
                      alignItems: "flex-end",
                      justifyContent: "flex-start",
                      top: -5,
                      right: -5,
                    }}
                  >
                    <TouchableOpacity
                      style={{
                        height: (mobileW * 7) / 100,
                        width: (mobileW * 7) / 100,
                      }}
                      activeOpacity={1}
                      onPress={() =>
                        this.setState({ counter_offer_modal: false })
                      }
                    >
                      <Image
                        source={localimag.cancel}
                        style={{
                          height: (mobileW * 6) / 100,
                          width: (mobileW * 6) / 100,
                        }}
                      ></Image>
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 60) / 100,
                      alignSelf: "center",
                      marginTop: (mobileH * 2) / 100,
                    }}
                  >
                    {/* ---------------- */}

                    <Text
                      style={{
                        fontSize: (mobileW * 5) / 100,
                        fontFamily: Font.FontBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 6) / 100,
                        paddingLeft: (mobileW * 0.5) / 100,
                      }}
                    >
                      {Lang_chg.counter_offer_txt[config.language]}
                    </Text>

                    <TextInput
                      style={{
                        width: (mobileW * 60) / 100,
                        color: Colors.black_color,
                        justifyContent: "center",
                        fontSize: (mobileW * 3.5) / 100,
                        paddingLeft: (mobileW * 1) / 100,
                        fontFamily: Font.FontMedium,
                        paddingTop:
                          config.device_type == "ios"
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2.5) / 100,
                        paddingBottom:
                          config.device_type == "ios"
                            ? (mobileW * 3.3) / 100
                            : (mobileW * 3) / 100,
                      }}
                      ref={(input) => {
                        this.textinput = input;
                      }}
                      onChangeText={(txt) => {
                        this.setState({ counter_offer: txt });
                      }}
                      maxLength={16}
                      keyboardType={"number-pad"}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={
                        Lang_chg.enter_counter_offer_txt[config.language]
                      }
                    />

                    <View
                      style={{
                        width: (mobileW * 58) / 100,
                        alignSelf: "center",
                        borderBottomWidth: 0.8,
                        borderBottomColor: Colors.greyColor,
                      }}
                    ></View>

                    {/* ---------------- */}
                    <View
                      style={{
                        alignItems: "center",
                        alignSelf: "center",
                        marginTop: (mobileH * 3) / 100,
                      }}
                    >
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.counter_offer();
                        }}
                      >
                        <LinearGradient
                          style={{
                            width: (mobileW * 40) / 100,
                            paddingVertical: (mobileH * 1) / 100,
                            alignSelf: "center",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRadius: (mobileW * 8) / 100,
                            backgroundColor: Colors.black_color,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 3.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                            }}
                          >
                            {Lang_chg.submit_txt[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </Modal>

          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.sendCostFeeModal}
            onRequestClose={() => {
              this.setState({ sendCostFeeModal: false });
            }}
          >
            <View style={{ flex: 1 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.theme_color }}
              />
              <StatusBar
                hidden={false}
                StatusBarStyle="light-content"
                backgroundColor={Colors.theme_color}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  flex: 1,
                  backgroundColor: "#00000090",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={[
                    {
                      alignSelf: "center",
                      backgroundColor: Colors.whiteColor,
                      height: (mobileW * 60) / 100,
                      width: (mobileW * 70) / 100,
                      borderRadius: (mobileW * 5) / 100,
                    },
                  ]}
                >
                  <View
                    style={{
                      width: "100%",
                      alignItems: "flex-end",
                      justifyContent: "flex-start",
                      top: -5,
                      right: -5,
                    }}
                  >
                    <TouchableOpacity
                      style={{
                        height: (mobileW * 7) / 100,
                        width: (mobileW * 7) / 100,
                      }}
                      activeOpacity={1}
                      onPress={() => this.setState({ sendCostFeeModal: false })}
                    >
                      <Image
                        source={localimag.cancel}
                        style={{
                          height: (mobileW * 6) / 100,
                          width: (mobileW * 6) / 100,
                        }}
                      ></Image>
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 60) / 100,
                      alignSelf: "center",
                      marginTop: (mobileH * 2) / 100,
                    }}
                  >
                    {/* ---------------- */}

                    <Text
                      style={{
                        fontSize: (mobileW * 5) / 100,
                        fontFamily: Font.FontBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 6) / 100,
                        paddingLeft: (mobileW * 0.5) / 100,
                      }}
                    >
                      {Lang_chg.CostFee[config.language]}
                    </Text>

                    <TextInput
                      style={{
                        width: (mobileW * 60) / 100,
                        color: Colors.black_color,
                        justifyContent: "center",
                        fontSize: (mobileW * 3.5) / 100,
                        paddingLeft: (mobileW * 1) / 100,
                        fontFamily: Font.FontMedium,
                        paddingTop:
                          config.device_type == "ios"
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2.5) / 100,
                        paddingBottom:
                          config.device_type == "ios"
                            ? (mobileW * 3.3) / 100
                            : (mobileW * 3) / 100,
                      }}
                      ref={(input) => {
                        this.textinput = input;
                      }}
                      onChangeText={(txt) => {
                        this.setState({ cost_fee: txt });
                      }}
                      maxLength={16}
                      keyboardType={"number-pad"}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.enter_cost_fee_txt[config.language]}
                    />

                    <View
                      style={{
                        width: (mobileW * 58) / 100,
                        alignSelf: "center",
                        borderBottomWidth: 0.8,
                        borderBottomColor: Colors.greyColor,
                      }}
                    ></View>

                    {/* ---------------- */}
                    <View
                      style={{
                        alignItems: "center",
                        alignSelf: "center",
                        marginTop: (mobileH * 3) / 100,
                      }}
                    >
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.send_cost_fee();
                        }}
                      >
                        <LinearGradient
                          style={{
                            width: (mobileW * 40) / 100,
                            paddingVertical: (mobileH * 1) / 100,
                            alignSelf: "center",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRadius: (mobileW * 8) / 100,
                            backgroundColor: Colors.black_color,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 3.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                            }}
                          >
                            {Lang_chg.submit_txt[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </Modal>
          {/* --------------------------------------- */}

          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.modalVisible}
            onRequestClose={() => {
              this.setState({ modalVisible: false });
            }}
          >
            <View style={{ flex: 1 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.theme_color }}
              />
              <StatusBar
                hidden={false}
                StatusBarStyle="light-content"
                backgroundColor={Colors.theme_color}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View style={{ flex: 1, backgroundColor: "#00000090" }}>
                <View style={styles.cameraview}>
                  <View style={styles.topview}>
                    <View style={styles.txt_topview}>
                      <Text
                        style={{
                          alignItems: "center",
                          fontSize: (mobileW * 4.2) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.cancletextcolor,
                          alignSelf: "center",
                        }}
                      >
                        {Lang_chg.select_option_txt[config.language]}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: "100%",
                        borderBottomColor: Colors.border_color,
                        borderBottomWidth: 1,
                      }}
                    ></View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => {
                        this.senduserreport();
                      }}
                      style={styles.txt_topview}
                    >
                      <Text
                        style={{
                          alignItems: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.cancletextcolor,
                          alignSelf: "center",
                        }}
                      >
                        {Lang_chg.report_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                    <View
                      style={{
                        width: "100%",
                        borderBottomColor: Colors.border_color,
                        borderBottomWidth: 1,
                      }}
                    ></View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => this.block_unblock()}
                      style={styles.txt_topview}
                    >
                      <Text
                        style={{
                          alignItems: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.cancletextcolor,
                          alignSelf: "center",
                        }}
                      >
                        {this.state.block_status == "no"
                          ? Lang_chg.block_txt[config.language]
                          : Lang_chg.unblock_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                    <View
                      style={{
                        width: "100%",
                        borderBottomColor: Colors.border_color,
                        borderBottomWidth: 1,
                      }}
                    ></View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => this.permmissionclearchat()}
                      style={styles.txt_topview}
                    >
                      <Text
                        style={{
                          alignItems: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.cancletextcolor,
                          alignSelf: "center",
                        }}
                      >
                        {Lang_chg.chatclear[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({ modalVisible: false });
                    }}
                    style={[styles.topview, { marginTop: (mobileW * 5) / 100 }]}
                  >
                    <View style={styles.txt_topview}>
                      <Text
                        style={{
                          alignItems: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.redColor,
                          alignSelf: "center",
                        }}
                      >
                        {Lang_chg.cancel_txt[config.language]}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          <View style={{ flex: 1, backgroundColor: Colors.white_color }}>
            {/* ---------------player/club side popup show---------- */}
            <View
              style={{
                paddingVertical: (mobileH * 1) / 100,
                backgroundColor: Colors.theme_color,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingHorizontal: (mobileW * 3) / 100,
                  backgroundColor: Colors.theme_color,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <TouchableOpacity
                    onPress={() => {
                      this.props.navigation.goBack();
                    }}
                    activeOpacity={0.9}
                    style={{
                      width: (mobileW * 10) / 100,
                      alignItems: "center",
                      justifyContent: "center",
                      height: (mobileW * 10) / 100,
                    }}
                  >
                    <Image
                      resizeMode="contain"
                      style={{
                        width: (mobileW * 5.5) / 100,
                        height: (mobileW * 5.5) / 100,
                      }}
                      source={localimag.back}
                    ></Image>
                  </TouchableOpacity>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      onError={() => {
                        var data = this.state.data;
                        data.image = null;
                        this.setState({
                          data: data,
                        });
                      }}
                      source={
                        this.state.data.image != null
                          ? { uri: this.state.data.image }
                          : localimag.userplaceholder
                      }
                      style={{
                        width: (mobileW * 12) / 100,
                        height: (mobileW * 12) / 100,
                        borderRadius: (mobileW * 6) / 100,
                      }}
                    ></Image>
                    <View
                      style={{
                        marginLeft: (mobileW * 2) / 100,
                        marginRight:
                          config.textalign == "left" ? 0 : (mobileW * 2) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: Font.FontRegular,
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.white_color,
                        }}
                      >
                        {this.state.data.other_user_name}
                      </Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({ modalVisible: true });
                  }}
                  activeOpacity={0.9}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    height: (mobileW * 10) / 100,
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                    }}
                    source={localimag.dots}
                  ></Image>
                </TouchableOpacity>
              </View>
            </View>
            {this.state.pay_modal == true && this.state.earning_id != 0 && (
              <View
                style={[
                  styles.RecruiterView,
                  {
                    backgroundColor: Colors.whiteColor,
                    marginTop: (mobileH * 1) / 100,
                  },
                ]}
              >
                {this.state.status == 0 && (
                  <View style={styles.RecruiterView1}>
                    <Text style={styles.Nametxt}>
                      Hello {this.state.name},{" "}
                      {Lang_chg.HelloMichael[config.language]}{" "}
                      {this.state.send_price} (
                      {Lang_chg.CostFee[config.language]})
                    </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginTop: (mobileH * 1.2) / 100,
                        alignSelf: "center",
                        width: (mobileW * 85) / 100,
                      }}
                    >
                      {/* accept */}
                      <TouchableOpacity
                        activeOpacity={1}
                        onPressIn={() => this.accept_reject(1)}
                        style={[
                          styles.RejectBox,
                          {
                            borderColor: Colors.Greentxt,
                            backgroundColor: Colors.LightGreen,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Greentxt },
                          ]}
                        >
                          {Lang_chg.Accept[config.language]}
                        </Text>
                      </TouchableOpacity>
                      {/* counter offer */}
                      {this.state.status != 3 && (
                        <TouchableOpacity
                          activeOpacity={1}
                          onPress={() =>
                            this.setState({ counter_offer_modal: true })
                          }
                          style={[
                            styles.RejectBox,
                            {
                              borderColor: Colors.Greentxt,
                              backgroundColor: Colors.LightGreen,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.AcceptRejecttxt,
                              { color: Colors.Greentxt },
                            ]}
                          >
                            {Lang_chg.CounterOffer[config.language]}
                          </Text>
                        </TouchableOpacity>
                      )}
                      {/* reject */}
                      <TouchableOpacity
                        activeOpacity={1}
                        onPressIn={() => this.accept_reject(2)}
                        style={[
                          styles.RejectBox,
                          {
                            borderColor: Colors.Red1,
                            backgroundColor: Colors.LightRed1,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Red1 },
                          ]}
                        >
                          {Lang_chg.Reject[config.language]}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {this.state.status == 1 &&
                  (this.state.accepted_by == 1 ||
                    this.state.accepted_by == 2) && (
                    <View>
                      {this.state.counter_status == 1 ? (
                        <Text style={styles.Nametxt}>
                          {Lang_chg.yourcounterOfferaccepted[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.counter_price}
                          </Text>
                        </Text>
                      ) : (
                        <Text style={styles.Nametxt}>
                          Hello {this.state.name},{" "}
                          {Lang_chg.HelloMichael[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.send_price}
                          </Text>
                        </Text>
                      )}

                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          marginTop: (mobileH * 1.2) / 100,
                          alignSelf: "center",
                          width: (mobileW * 85) / 100,
                        }}
                      >
                        <TouchableOpacity
                          activeOpacity={1}
                          onPress={() => this.pay_cost_fee()}
                          style={[
                            styles.RejectBox,
                            {
                              borderColor: Colors.Greentxt,
                              backgroundColor: Colors.LightGreen,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.AcceptRejecttxt,
                              { color: Colors.Greentxt },
                            ]}
                          >
                            {Lang_chg.pay_cost_fee_txt[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                {this.state.status == 3 && (
                  <View style={styles.RecruiterView1}>
                    <Text style={styles.Nametxt}>
                      {Lang_chg.youSendcounterOffer[config.language]}
                    </Text>

                    <View
                      style={{
                        paddingLeft: (mobileW * 1) / 100,
                        paddingVertical: (mobileH * 0.8) / 100,
                        alignSelf: "flex-start",
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: (mobileW * 2) / 100,
                        flexDirection: "row",
                      }}
                    >
                      <View
                        style={{
                          height: (mobileW * 2) / 100,
                          width: (mobileW * 2) / 100,
                          borderRadius: (mobileW * 2) / 100,
                          backgroundColor: Colors.redColor,
                        }}
                      ></View>
                      <Text
                        style={[
                          styles.AcceptRejecttxt,
                          {
                            marginLeft: (mobileW * 1) / 100,
                            color: Colors.redColor,
                          },
                        ]}
                      >
                        {Lang_chg.Pending[config.language]}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            )}
            {/* ---------------recruiter side popup show---------- */}
            {this.state.CostFeeModal == true && (
              <View
                style={[
                  styles.RecruiterView,
                  {
                    backgroundColor: Colors.whiteColor,
                    marginTop: (mobileH * 1) / 100,
                  },
                ]}
              >
                {this.state.transfer_detail_arr == "NA" && (
                  <View style={styles.RecruiterView1}>
                    <Text style={styles.Nametxt}>
                      {Lang_chg.send_Cost_fee[config.language]}
                    </Text>

                    {/* ---------- send button---------- */}
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginTop: (mobileH * 1.2) / 100,
                        alignSelf: "center",
                        width: (mobileW * 85) / 100,
                      }}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          this.setState({
                            // CostFeeModal:false,
                            sendCostFeeModal: true,
                          });
                        }}
                      >
                        <LinearGradient
                          start={{ x: 0, y: 1 }}
                          end={{ x: 0, y: 0 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                          style={[styles.RejectBox]}
                        >
                          <Text
                            style={[
                              styles.AcceptRejecttxt,
                              { color: Colors.whiteColor },
                            ]}
                          >
                            {Lang_chg.Send_txt[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {this.state.transfer_detail_arr != "NA" && (
                  <View style={styles.RecruiterView1}>
                    {this.state.status == 0 && (
                      <View>
                        <Text style={styles.Nametxt}>
                          {Lang_chg.you_have_send_Cost_fee[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.send_price}
                          </Text>
                        </Text>

                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: (mobileH * 1.2) / 100,
                            alignSelf: "center",
                            width: (mobileW * 85) / 100,
                          }}
                        >
                          <View
                            style={{
                              paddingLeft: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 0.8) / 100,
                              alignSelf: "center",
                              justifyContent: "center",
                              alignItems: "center",
                              marginRight: (mobileW * 2) / 100,
                              flexDirection: "row",
                            }}
                          >
                            <View
                              style={{
                                height: (mobileW * 2) / 100,
                                width: (mobileW * 2) / 100,
                                borderRadius: (mobileW * 2) / 100,
                                backgroundColor: Colors.redColor,
                              }}
                            ></View>
                            <Text
                              style={[
                                styles.AcceptRejecttxt,
                                {
                                  marginLeft: (mobileW * 1) / 100,
                                  color: Colors.redColor,
                                },
                              ]}
                            >
                              {Lang_chg.Pending[config.language]}
                            </Text>
                          </View>
                        </View>
                      </View>
                    )}
                    {this.state.status == 1 && this.state.accepted_by == 1 && (
                      <View>
                        <Text style={styles.Nametxt}>
                          {Lang_chg.yourOfferaccepted[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.send_price}
                          </Text>
                        </Text>
                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: (mobileH * 1.2) / 100,
                            alignSelf: "center",
                            width: (mobileW * 85) / 100,
                          }}
                        >
                          <View
                            style={{
                              paddingHorizontal: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 0.8) / 100,
                            }}
                          >
                            <Text
                              style={[
                                styles.AcceptRejecttxt,
                                { color: Colors.Greentxt },
                              ]}
                            >
                              {Lang_chg.Accepted[config.language]}
                            </Text>
                          </View>
                        </View>
                        {/* ------------------------------ */}
                        {/* <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: mobileH * 1.2 / 100,
                                    alignSelf: 'center',
                                    width: mobileW * 85 / 100,
                                }}>
                                
                                <TouchableOpacity
                                activeOpacity={1}
                                    onPress={() => this.accept_reject(1)}
                                    style={[styles.RejectBox, { borderColor: Colors.Greentxt, backgroundColor: Colors.LightGreen }]}>
                                    <Text style={[styles.AcceptRejecttxt, { color: Colors.Greentxt }]}>
                                        {Lang_chg.Accept[config.language]}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => this.accept_reject(2)}
                            style={[styles.RejectBox, { borderColor: Colors.Red1, backgroundColor: Colors.LightRed1 }]}>
                            <Text style={[styles.AcceptRejecttxt, { color: Colors.Red1 }]}>
                                {Lang_chg.Reject[config.language]}
                            </Text>
                        </TouchableOpacity>
                                  
                                  
                                    

                                </View> */}
                      </View>
                    )}
                    {this.state.status == 1 && this.state.accepted_by == 2 && (
                      <View>
                        <Text style={styles.Nametxt}>
                          {Lang_chg.acceptCounter_offer[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.counter_price}
                          </Text>
                        </Text>

                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: (mobileH * 1.2) / 100,
                            alignSelf: "center",
                            width: (mobileW * 85) / 100,
                          }}
                        >
                          <View
                            style={{
                              paddingHorizontal: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 0.8) / 100,
                            }}
                          >
                            <Text
                              style={[
                                styles.AcceptRejecttxt,
                                { color: Colors.Greentxt },
                              ]}
                            >
                              {Lang_chg.Accepted[config.language]}
                            </Text>
                          </View>
                        </View>
                      </View>
                    )}
                    {this.state.status == 3 && (
                      <View>
                        <Text style={styles.Nametxt}>
                          {Lang_chg.send_Counter_offer[config.language]}
                          <Text
                            style={[
                              styles.Nametxt,
                              { fontFamily: Font.FontBold },
                            ]}
                          >
                            {" "}
                            ${this.state.counter_price}
                          </Text>
                        </Text>
                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: (mobileH * 1.2) / 100,
                            alignSelf: "center",
                            width: (mobileW * 85) / 100,
                          }}
                        >
                          <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => this.accept_reject(1)}
                            style={[
                              styles.RejectBox,
                              {
                                borderColor: Colors.Greentxt,
                                backgroundColor: Colors.LightGreen,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.AcceptRejecttxt,
                                { color: Colors.Greentxt },
                              ]}
                            >
                              {Lang_chg.Accept[config.language]}
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => this.accept_reject(2)}
                            style={[
                              styles.RejectBox,
                              {
                                borderColor: Colors.Red1,
                                backgroundColor: Colors.LightRed1,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.AcceptRejecttxt,
                                { color: Colors.Red1 },
                              ]}
                            >
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </View>
                )}
              </View>
            )}

            <View
              style={{
                width: "95%",
                alignSelf: "center",
                paddingTop: (mobileH * 5) / 100,
                // paddingBottom: mobileH * 20 / 100
              }}
            >
              <FlatList
                data={this.state.data1}
                showsVerticalScrollIndicator={false}
                ref={(ref) => (this.FlatListRef = ref)}
                onContentSizeChange={() => this.FlatListRef.scrollToEnd()}
                contentContainerStyle={{ paddingBottom: (mobileH * 30) / 100 }}
                keyboardDismissMode="interactive"
                keyboardShouldPersistTaps="always"
                renderItem={({ item, index }) => {
                  return (
                    <View
                      style={{
                        width: "97%",
                        alignSelf: "center",
                        paddingVertical: 7,
                      }}
                    >
                      {item.userid != this.state.user_id && (
                        <View style={{ alignSelf: "flex-start", width: "75%" }}>
                          <View
                            style={{
                              marginHorizontal: (mobileW * 2) / 100,
                              paddingHorizontal: (mobileW * 6) / 100,
                              backgroundColor:
                                item.messageType != "image"
                                  ? Colors.greentabbottom
                                  : null,
                              // backgroundColor: Colors.greentabbottom,
                              paddingVertical: (mobileH * 1.5) / 100,
                              alignSelf: "flex-start",
                              borderTopStartRadius: (mobileW * 50) / 100,
                              borderTopEndRadius: (mobileW * 50) / 100,
                              borderBottomRightRadius: (mobileW * 50) / 100,
                            }}
                          >
                            {item.messageType == "text" && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 4) / 100,
                                  fontFamily: Font.FontBold,
                                  color: Colors.whiteColor,
                                }}
                              >
                                {item.name}
                              </Text>
                            )}
                            {item.messageType == "image" && (
                              <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => {
                                  this.props.navigation.navigate("ViewImage", {
                                    image: item.name,
                                  });
                                }}
                              >
                                <Image
                                  source={{ uri: config.img_url1 + item.name }}
                                  style={{
                                    width: (mobileW * 42) / 100,
                                    height: (mobileH * 30) / 100,
                                    borderRadius: 5,
                                    backgroundColor: Colors.imagebackcolor,
                                  }}
                                />
                              </TouchableOpacity>
                            )}
                          </View>
                          <Text
                            style={{
                              marginHorizontal: (mobileW * 2) / 100,
                              marginTop: (mobileH * 0.5) / 100,
                              fontSize: 10,
                              fontFamily: Font.FontMedium,
                              color: "#A5A3A4",
                            }}
                          >
                            {item.time}
                          </Text>
                        </View>
                      )}
                      {item.userid == this.state.user_id && (
                        <View
                          style={{
                            width: "75%",
                            alignSelf: "flex-end",
                            alignItems: "flex-end",
                          }}
                        >
                          <View
                            style={{
                              marginHorizontal: (mobileW * 2) / 100,
                              paddingHorizontal: (mobileW * 6) / 100,
                              backgroundColor:
                                item.messageType != "image" ? "#E9E7E8" : null,
                              borderTopStartRadius: (mobileW * 50) / 100,
                              borderTopEndRadius: (mobileW * 50) / 100,
                              borderBottomLeftRadius: (mobileW * 50) / 100,
                              paddingVertical: (mobileH * 1.5) / 100,
                              alignSelf: "flex-end",
                            }}
                          >
                            {item.messageType == "text" && (
                              <Text
                                style={{
                                  fontSize: (mobileW * 4) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: "#A5A3A4",
                                }}
                              >
                                {item.name}
                              </Text>
                            )}
                            {item.messageType == "image" && (
                              <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => {
                                  this.props.navigation.navigate("ViewImage", {
                                    image: item.name,
                                  });
                                }}
                              >
                                <Image
                                  source={{ uri: config.img_url + item.name }}
                                  style={{
                                    width: (mobileW * 42) / 100,
                                    height: (mobileH * 30) / 100,
                                    borderRadius: 5,
                                    backgroundColor: Colors.imagebackcolor,
                                  }}
                                />
                              </TouchableOpacity>
                            )}
                          </View>
                          <Text
                            style={{
                              marginHorizontal: (mobileW * 2) / 100,
                              marginTop: (mobileH * 0.5) / 100,
                              fontSize: 10,
                              fontFamily: Font.FontMedium,
                              color: "#A5A3A4",
                            }}
                          >
                            {item.time}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                }}
              />
            </View>
            {this.state.block_status == "no" && (
              <View
                style={{
                  height: (mobileH * 8) / 100,
                  bottom: 0,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  position: "absolute",
                  bottom: Platform.OS === "ios" ? this.state.bottom : 0,
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    this.btnOpneImageOption();
                  }}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: (mobileW * 15) / 100,
                    height: (mobileH * 8) / 100,
                    borderRightWidth: 0.5,
                    borderColor: Colors.white_color,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: Colors.theme_color,
                      borderRadius: (mobileW * 50) / 100,
                      width: (mobileW * 8) / 100,
                      height: (mobileW * 8) / 100,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      resizeMode="contain"
                      style={{
                        width: (mobileW * 3.5) / 100,
                        height: (mobileW * 3.5) / 100,
                      }}
                      source={localimag.camera}
                    ></Image>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    backgroundColor: "#E9E7E8",
                    width: (mobileW * 70) / 100,
                    borderRadius: (mobileW * 50) / 100,
                    paddingVertical: (mobileH * 1.7) / 100,
                  }}
                >
                  <View
                    style={{ width: "100%", marginLeft: (mobileW * 2) / 100 }}
                  >
                    <TextInput
                      onChangeText={(txt) => {
                        this.setState({ chatmsg: txt });
                      }}
                      ref={(input) => {
                        this.chatmsg = input;
                      }}
                      keyboardType="default"
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      style={[
                        styles.txteditemail,
                        { color: Colors.black_color },
                      ]}
                      placeholderTextColor={"#A5A3A4"}
                      placeholder={Lang_chg.type_something_txt[config.language]}
                      onFocus={() => {
                        this.setState({
                          bottom: this.state.notch == true ? 45 : 22,
                        });
                      }}
                      onBlur={() => {
                        this.setState({ bottom: 0 });
                      }}
                    ></TextInput>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    this.sendmessagebtn();
                  }}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: (mobileW * 15) / 100,
                    height: (mobileH * 8) / 100,
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      width: (mobileW * 8) / 100,
                      height: (mobileW * 8) / 100,
                    }}
                    source={localimag.sendIcon}
                  ></Image>
                </TouchableOpacity>
              </View>
            )}
            {this.state.block_status == "yes" && (
              <View
                style={{
                  height: (mobileH * 8) / 100,
                  bottom: 0,
                  justifyContent: "center",
                  position: "absolute",
                  alignItems: "center",
                  width: mobileW,
                }}
              >
                <Text
                  style={{
                    color: Colors.redColor,
                    fontFamily: Font.FontBold,
                    fontSize: (mobileW * 4) / 100,
                  }}
                >
                  {Lang_chg.you_blocked_this_user[config.language]}
                </Text>
              </View>
            )}
          </View>
        </SafeAreaView>
      </TouchableOpacity>
    );
  };
  //------for chat design end ---------------------
  render() {
    consolepro.consolelog("this.state.data.other_user_name", this.state.data);
    if (config.device_type == "ios") {
      return (
        <KeyboardAvoidingView style={styles.container} behavior="padding">
          {this.chatrenderdata()}
        </KeyboardAvoidingView>
      );
    } else {
      return this.chatrenderdata();
    }
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  button: {
    backgroundColor: Colors.chat_back,
    width: "90%",
    borderRadius: 8,
    paddingVertical: 8.5,
    marginTop: 7,
    marginTop: 10,
    alignSelf: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white_color,
  },
  txteditemail: {
    fontSize: (mobileW * 3.5) / 100,
    width: "100%",
    paddingVertical: (mobileW * 0.01) / 100,
    fontFamily: Font.FontLight,
    color: Colors.whiteColor,
  },
  txt_topview: {
    backgroundColor: Colors.whiteColor,
    alignSelf: "center",
    alignItems: "center",
    paddingVertical: (mobileW * 4) / 100,
    width: "90%",
  },
  topview: {
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    borderRadius: 10,
  },
  cameraview: {
    bottom: (mobileW * 5) / 100,
    position: "absolute",
    alignSelf: "center",
    width: mobileW,
    zIndex: 1.3,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 94) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginTop: (mobileW * 2) / 100,
    alignSelf: "center",
  },
  RecruiterView1: {
    width: (mobileW * 84) / 100,
  },
  Nametxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 0.8) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderWidth: 1,
    marginRight: (mobileW * 2) / 100,
  },
  AcceptRejecttxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
  },
});
