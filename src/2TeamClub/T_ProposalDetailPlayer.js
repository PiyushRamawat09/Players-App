import React, { Component } from 'react';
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
} from 'react-native';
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
} from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';

import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
import { Linking } from 'react-native';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';

const month = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

import RBSheet from 'react-native-raw-bottom-sheet';
global.date_1 = new Date();

export default class T_ProposalDetailPlayer extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      proposalRequestArr: [
        { id: 0, image: localimag.boy3, name: 'Alex james, 20', status: true },
        {
          id: 0,
          image: localimag.boy5,
          name: 'Michael Hopper, 20',
          status: false,
        },
      ],
      askMoreInfoModal: false,
      sendQueStatus: false,
      scheduleMeetingModal: false,
      meetingStatus: false,

      addQue: false,
      // project_id:this.props.route.params.project_id,
      project_id: 0,
      proposal_id: this.props.route.params.proposal_id,
      type: this.props.route.params.type, //1-by_players 2-by_me
      proposal_arr: 'NA',
      user_id: '',
      position_name: '',
      description: '',
      nationality_image: '',
      nationality_name: '',
      more_information_arr: 'NA',
      player_id: '',
      player_age: '',
      player_image: '',
      player_name: '',
      player_nationality_image: '',
      player_nationality_name: '',
      player_position_name: '',
      transfer_owner_note: '',
      transfer_owner_percentage: '',
      contract_period_from_date: '',
      contract_period_to_date: '',
      proposal_status: '',
      info_sub_by_player: 'NA',
      sendOfferModal: '',

      // ------------send offer--------
      send_offer_note: '',
      filename: '',
      fileurl: '',
      offer_letter_arr: 'NA',
      counter_letter_arr: 'NA',

      selectedClosingTime: new Date(),
      row_date: new Date(),
      showDate: '',
      selectDate: '',
      row_time: new Date(),
      showTime: '',
      selectTime: '',
      meeting_arr: 'NA',
      meeting_id: '',
      question_arr: 'NA',
      question: '',
      send_by: '',
      askMoreInfoModalbyRecruiter: false,
      fileSize: 0,
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  async componentDidMount() {
    consolepro.consolelog('Iam on T_ProposalDetailPlayer page');
    consolepro.consolelog('typeeeee', this.state.type);
    consolepro.consolelog('I am in T_ProposalDetailPlayer page');
    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        this.getproposalbyTeam(1);
        this.setState({ type: this.props.route.params.type });
        setTimeout(() => {
          consolepro.consolelog('typpeeeeee', this.state.type);
        }, 300);
      },
    );
    this.getproposalbyTeam(0);
  }

  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  // video call function
  getRoomDetails = async () => {
    var user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details1234', user_details);

    var user_id = user_details.user_id;
    // ----------------- Make Url For Particular API ----------------
    let url = config.baseURL + 'video_chat_start_call.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('other_user_id', this.state.player_id);
    data.append('proposal_id', this.state.proposal_id);
    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    //----------- Call Get API OR POST To Send Your Request -------------
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        if (obj.success == true) {
          consolepro.consolelog('response of video call start', obj);
          var video_data = obj.video_data;
          var room_id = '';
          var token = '';
          var video_call_id = '';
          // if (obj.notification_arr != 'NA') {
          //  notification.notification_arr(obj.notification_arr)
          // }
          if (video_data != 'NA') {
            room_id = video_data.room_id;
            token = video_data.token;
            video_call_id = video_data.video_call_id;
            consolepro.consolelog('room_id', room_id);
            consolepro.consolelog('token', token);
            consolepro.consolelog('other_user_id', this.state.player_id);
            consolepro.consolelog('video_call_id', video_call_id);

            // this.props.navigation.navigate('T_VideoCall', {
            //   room_id: room_id,
            //   proposal_id: this.state.proposal_id,
            //   status: 'outcome',
            //   token: token,
            //   // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhY2Nlc3Nfa2V5IjoiNjMzZmE4ZTRlMDg4NjNhM2YyZjgyYmU2Iiwicm9vbV9pZCI6IjYzZWEzMjdkZmExMTBkZDM1ODk2MmQ4NCIsInVzZXJfaWQiOiI0MDciLCJyb2xlIjoiaG9zdCIsImp0aSI6IjBhYmU4MDlmLTEyMGQtNGRlNC05NGMzLWZhYWViZTQzYTk0NiIsInR5cGUiOiJhcHAiLCJ2ZXJzaW9uIjoyLCJleHAiOjE2NzYzNzkxMzN9.3aQSSNex-Nmy93ZHUQoWCGyeayWXZcO22zUPjd_GSUQ" ,
            //   other_user_id: this.state.player_id,

            //   video_call_id: video_call_id,
            // });

            this.props.navigation.navigate('ZegoVideoCall', {
              room_id: room_id,
              proposal_id: this.state.proposal_id,
              status: 'outcome',
              token: token,
              // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhY2Nlc3Nfa2V5IjoiNjMzZmE4ZTRlMDg4NjNhM2YyZjgyYmU2Iiwicm9vbV9pZCI6IjYzZWEzMjdkZmExMTBkZDM1ODk2MmQ4NCIsInVzZXJfaWQiOiI0MDciLCJyb2xlIjoiaG9zdCIsImp0aSI6IjBhYmU4MDlmLTEyMGQtNGRlNC05NGMzLWZhYWViZTQzYTk0NiIsInR5cGUiOiJhcHAiLCJ2ZXJzaW9uIjoyLCJleHAiOjE2NzYzNzkxMzN9.3aQSSNex-Nmy93ZHUQoWCGyeayWXZcO22zUPjd_GSUQ" ,
              other_user_id: this.state.player_id,
              video_call_id: video_call_id,
            });
          }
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
                false,
              );
            }, 300);
          }
          return false;
        }
      })
      .catch(error => {
        consolepro.consolelog(error);
      });
  };


  async generateUniqueId() {
    let result = await localStorage.getItemString("user_id");

    let url = config.baseURL + "generate_unique_id.php?user_id=" + result;
    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url)
      .then((obj) => {
        consolepro.consolelog("sucess response --->", obj);

        if (obj.success == "true") {
          consolepro.consolelog("hello", obj.generate_unique_id);
          this.props.navigation.navigate("ZegoVideoCall", {
            userId: result,
            callID: obj.generate_unique_id,
            OtherUserId: this.state.player_id,
            proposal_id: this.state.proposal_id,
            status: "user",
            video_call_id: "",
          });
        } else {
          if (obj.decode_status == 101) {
            msgProvider.toast(obj.msg[config.language], "center");
            this.props.navigation.navigate("Login");
          } else {
            if (obj.active_status == 0) {
              config.checkUserDeactivate(this.props.navigation);
              return false;
            } else {
              // setTimeout(() => {
              //   msgProvider.toast(obj.msg[config.language], "center");
              //   return false;
              // }, 300);
            }
          }
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-- error -- " + error);
      });
  }

  //end

  getproposalbyTeam = async page => {
    let { proposal_id, project_id } = this.state;
    consolepro.consolelog({ proposal_id, project_id });
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      'club_proposal_by_me_view_details.php?user_id=' +
      user_id_get +
      '&proposal_id=' +
      proposal_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({ refresh: false });

          var data3 = obj.meeting_arr;
          if (data3 != 'NA') {
            this.setState({
              meeting_arr: data3,
              selectDate: data3.scheduled_date_get,
              row_date: data3.scheduled_date_get,
              showDate: data3.scheduled_date,
              selectTime: data3.scheduled_time_get,
              showTime: data3.scheduled_time,
              meeting_id: data3.meeting_id,
              // row_time:data3.scheduled_time_get
            });
            var combined = new Date(
              data3.scheduled_date_get + ' ' + data3.scheduled_time_get,
            );
            consolepro.consolelog('combinedddddd', combined);
            this.setState({ row_time: combined });
          }

          var data2 = obj.counter_letter_arr;
          if (data2 != 'NA') {
            this.setState({ counter_letter_arr: data2 });
          }
          var data = obj.information_submitted_by_player;
          var data1 = obj.offer_letter_arr;
          if (data1 != 'NA') {
            this.setState({ offer_letter_arr: data1 });
          }
          if (data != 'NA') {
            this.setState({
              in_sub_by_player: data,
              in_sub_by_player1: data,
              position_name: data.position_name,
              proposal_status: data.proposal_status,
              description: data.note,
              nationality_image: data.nationality_image,
              nationality_name: data.nationality_name,
              player_age: data.player_age,
              player_image: data.player_image,
              player_id: data.player_id,
              player_name: data.player_name,
              player_nationality_image: data.player_nationality_image,
              player_nationality_name: data.player_nationality_name,
              player_position_name: data.player_position_name,
              transfer_owner_note: data.transfer_owner_note,
              transfer_owner_percentage: data.transfer_owner_percentage,
              contract_period_from_date: data.contract_period_from_date,
              contract_period_to_date: data.contract_period_to_date,
              send_by: data.send_by,
            });
          } else {
            this.setState({ in_sub_by_player: 'NA', in_sub_by_player1: 'NA' });
          }
          if (obj.more_information_arr != 'NA') {
            this.setState({ info_sub_by_player: obj.more_information_arr });
            let q_arr = obj.more_information_arr.Question_and_answer;
            if (q_arr != 'NA') {
              this.setState({
                question_arr: q_arr,
              });
            }
          }
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false,
        );
      });
  };

  getSize = async bytes => {
    consolepro.consolelog('bytes', bytes);
    var marker = 1024; // Change to 1000 if required
    var decimal = 2; // Change as required
    var kiloBytes = marker; // One Kilobyte is 1024 bytes
    var megaBytes = marker * marker; // One MB is 1024 KB
    var gigaBytes = marker * marker * marker; // One GB is 1024 MB

    // return bytes if less than a KB
    if (bytes < kiloBytes) return bytes + ' Bytes';
    // return KB if less than a MB
    else if (bytes < megaBytes)
      bytes = (bytes / kiloBytes).toFixed(decimal) + ' KB';
    // return MB if less than a GB
    else if (bytes < gigaBytes)
      bytes = (bytes / megaBytes).toFixed(decimal) + ' MB';
    // return GB if less than a TB
    else bytes = (bytes / gigaBytes).toFixed(decimal) + ' GB';

    consolepro.consolelog('bytes', bytes);
    this.setState({ fileSize: bytes });
  };

  documentPickerFunc = async () => {
    consolepro.consolelog('iamheredoc');
    var filename = 'NA';
    var fileurl = 'NA';
    try {
      const pickerResult = await DocumentPicker.pickSingle({
        presentationStyle: 'fullScreen',
        type: [types.pdf],
        copyTo: 'cachesDirectory',
      });
      consolepro.consolelog('result', pickerResult);
      var bytes = pickerResult.size;
      consolepro.consolelog('bytes', bytes);
      this.getSize(bytes);

      this.setState({
        fileurl: pickerResult.uri,
        filename: pickerResult.name,
      });

      //   setResult([pickerResult])
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('cancelled');
        // User cancelled the picker, exit any dialogs or menus and move on
      } else if (isInProgress(err)) {
        console.log(
          'multiple pickers were opened, only the last will be considered',
        );
      } else {
        throw err;
      }
    }

    consolepro.consolelog('this.state.filename', this.state.filename);
    consolepro.consolelog(' this.state.fileurl', this.state.fileurl);
    // data.append("attachment_pdf", {
    //     uri: this.state.post_image.fileurl,
    //     type: 'image/jpg', // or photo.type
    //     name: this.state.post_image.filename
    // })
  };

  ask_more_informationby_recruiter = () => {
    this.setState({ askMoreInfoModalbyRecruiter: false });
    let url = config.baseURL + 'club_ask_for_more_information.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', this.state.proposal_id);

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        //   return false
        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
        //  msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
      });
  };

  ask_more_information = () => {
    this.setState({ askMoreInfoModal: false });
    let que = [];
    if (this.state.type == 1) {
      let { question_arr } = this.state;

      consolepro.consolelog('question', question_arr);
      if (question_arr == 'NA') {
        msgProvider.toast(msgText.emptyquestion[config.language], 'center');
        return false;
      }
      for (let i = 0; i < question_arr.length; i++) {
        que.push(question_arr[i]);
      }
      consolepro.consolelog('que', que.join(','));
    }
    let url = config.baseURL + 'club_ask_for_more_information.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', this.state.proposal_id);

    if (this.state.type == 1) {
      data.append('question', que.join(','));
    }

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        //   return false
        if (obj.success == 'true') {
          this.ask_more_by_players.close();
          this.getproposalbyTeam(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
        //  msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
      });
  };

  send_proposal = () => {
    let { player_id, proposal_id, send_offer_note, filename, fileurl } =
      this.state;
    consolepro.consolelog({
      player_id,
      proposal_id,
      send_offer_note,
      filename,
      fileurl,
    });

    if (send_offer_note.trim().length <= 0) {
      msgProvider.toast(msgText.emptyMessage[config.language], 'center');
      return false;
    }

    if (fileurl.trim().length <= 0) {
      msgProvider.toast(msgText.emptydocument[config.language], 'center');
      return false;
    }

    let url = config.baseURL + 'club_send_offer_letter.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('player_id', player_id);
    data.append('proposal_id', proposal_id);
    data.append('size', this.state.fileSize);
    data.append('pdf', {
      uri: fileurl,
      type: 'image/jpg', // or photo.type
      name: filename,
    });
    data.append('offer_letter_note', send_offer_note.trim());

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    this.RBSheet.close();

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
        //  msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
      });
  };

  //   ---------scheduled date ----------
  Select_date_check = async date => {
    var d = new Date(this.state.row_date);
    if (d != '') {
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
      consolepro.consolelog('h', h);
      consolepro.consolelog('m', m);
    } else {
      let d = new Date();
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var h = d.getHours();
      var m = d.getMinutes();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
    }
    consolepro.consolelog('h', h);
    consolepro.consolelog('m', m);
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showDate: fulldate,
      selectDate: fulldate1,
    });

    this.DatePicker.close();
  };

  setDate = d => {
    this.setState({ row_date: d });
  };

  _closeDatePicker = () => {
    this.DatePicker.close();
  };

  //   schedule time--------------
  Select_time_check = async date => {
    var d = new Date(this.state.row_time);

    if (d != '') {
      var h = d.getHours();
      var m = d.getMinutes();
      var s = d.getSeconds();

      var ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12;
      h = h ? h : 12; // the hour '0' should be '12'

      m = m < 10 ? '0' + m : m;

      if (s.toString().length == 1) {
        s = '0' + s;
      }

      var time = h + ':' + m + ':' + ampm;
      var time1 = h + ':' + m + ':' + s; //with seconds
    } else {
      var h = d.getHours();
      var m = d.getMinutes();
      var m = d.getSeconds();

      var ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12;
      h = h ? h : 12; // the hour '0' should be '12'

      m = m < 10 ? '0' + m : m;

      if (s.toString().length == 1) {
        s = '0' + s;
      }

      var time = h + ':' + m + ':' + ampm;
      var time1 = h + ':' + m + ':' + s;
    }

    const now = moment().startOf('minute'); // Current time
    const selectedTime = moment(this.state.row_time); //selected time

    if (selectedTime.isBefore(now)) {
      consolepro.consolelog(
        'Selected time is before current time',
        selectedTime,
      );

      consolepro.consolelog('Current time', now);
      this.setState({
        showTime: '',
        selectTime: '',
      });
      msgProvider.toast(
        msgText.pleaseEntervalidTime[config.language],
        'center',
      );
    } else if (selectedTime.isAfter(now)) {
      consolepro.consolelog(
        'Selected time is after current time',
        selectedTime,
      );

      time1 = this.extractTime(this.state.row_time);

      consolepro.consolelog('Current time', now);
      this.setState({
        showTime: time,
        selectTime: time1,
      });
    }

    consolepro.consolelog({ time, time1 });
    consolepro.consolelog('row_time', this.state.row_time);

    // this.setState({
    //   showTime: time,
    //   selectTime: time1,
    // });

    this.TimePicker.close();
  };

  extractTime(dateString) {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  setTime = d => {
    this.setState({ row_time: d });
    consolepro.consolelog('d', d);
  };

  _closeTimePicker = () => {
    this.TimePicker.close();
  };

  schedule_meeting = () => {
    let { player_id, proposal_id, selectDate, selectTime, meeting_id } =
      this.state;
    consolepro.consolelog({
      player_id,
      proposal_id,
      selectDate,
      selectTime,
      meeting_id,
    });

    if (selectDate == '') {
      msgProvider.toast(msgText.emptydate[config.language], 'center');
      return false;
    }
    if (selectTime == '') {
      msgProvider.toast(msgText.emptytime[config.language], 'center');
      return false;
    }

    let url = config.baseURL + 'club_meeting_scheduled.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('player_id', player_id);
    data.append('proposal_id', proposal_id);
    data.append('scheduled_date', selectDate);
    data.append('scheduled_time', selectTime);
    data.append('meeting_id', meeting_id);

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    this.RBSheet1.close();

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
  };

  select_reject = proposal_status => {
    let { player_id, proposal_id } = this.state;
    consolepro.consolelog({ player_id, proposal_id });

    let url = config.baseURL + 'select_reject_player.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', proposal_id);
    data.append('proposal_status', proposal_status);

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
  };

  add_question = () => {
    let { question_arr, question } = this.state;
    consolepro.consolelog('question_arr', question_arr);
    consolepro.consolelog('question', question);
    let arr = [];
    consolepro.consolelog({ question_arr, question });

    if (question == '') {
      msgProvider.toast(msgText.emptyquestion[config.language], 'center');
      return false;
    }
    if (question_arr != 'NA') {
      question_arr.push(question);
      this.setState({ question_arr: question_arr });
    } else {
      arr.push(question);
      this.setState({ question_arr: arr });
    }
    this.setState({ question: '' });

    setTimeout(() => {
      consolepro.consolelog('question_arr after', this.state.question_arr);
    }, 400);
  };

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
        }}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Send offer  modal */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.sendOfferModal}
            onRequestClose={() => {
              this.setState({ sendOfferModal: false });
            }}>
            <View style={{ flex: 1, backgroundColor: Colors.theme_color }}>
              <SafeAreaView
                style={{ flex: 1, backgroundColor: Colors.theme_color }}
              />
              <StatusBar
                barStyle="dark-content"
                backgroundColor={Colors.theme_color}
                hidden={false}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  backgroundColor: Colors.theme_color,
                  height: (mobileH * 9) / 100,
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: mobileW,
                }}>
                <TouchableOpacity
                  style={{
                    width: (mobileW * 14) / 100,
                    height: (mobileW * 9) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: (mobileW * 4.5) / 100,
                  }}
                  onPress={() => this.props.navigation.goBack()}>
                  <Image
                    resizeMode="contain"
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                    }}
                    source={localimag.back}></Image>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  alignItems: 'center',
                  borderTopRightRadius: (mobileW * 4) / 100,
                  borderTopLeftRadius: (mobileW * 4) / 100,
                  backgroundColor: Colors.whiteColor,
                }}>
                <KeyboardAwareScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    flex: 1,
                    width: mobileW,
                    paddingBottom: (mobileH * 30) / 100,
                  }}
                  keyboardShouldPersistTaps="handled">
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      marginTop: (mobileW * 1) / 100,
                      borderTopLeftRadius: (mobileW * 18) / 100,
                      // bottom: 35,
                    }}>
                    {/* ----------Notes---------- */}
                    <Text
                      style={{
                        fontSize: (mobileW * 3.4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 6) / 100,
                      }}>
                      {Lang_chg.Note[config.language]}
                    </Text>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        borderRadius: 7,
                        flexDirection: 'row',
                        marginTop: (mobileH * 0.5) / 100,
                      }}>
                      <View
                        style={{
                          width: '6%',
                          marginTop:
                            Platform.OS == 'android'
                              ? (mobileH * 1.5) / 100
                              : Font.NoteIosMarginTop,
                        }}>
                        <Image
                          style={{
                            width: (mobileW * 4) / 100,
                            height: (mobileW * 4) / 100,
                            resizeMode: 'contain',
                          }}
                          source={localimag.NotePen}></Image>
                      </View>
                      <TextInput
                        style={{
                          width: (mobileW * 80) / 100,
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontMedium,
                          marginLeft: (mobileW * 2) / 100,
                          height: 100,
                          textAlignVertical: 'top',
                          color: Colors.black_color,
                        }}
                        multiline={true}
                        maxLength={250}
                        placeholderTextColor={Colors.GreyPlaceholder}
                        placeholder={Lang_chg.Note[config.language]}
                        keyboardType="default"
                        returnKeyLabel="done"
                        returnKeyType="done"
                        ref={input => {
                          this.mobilefield = input;
                        }}
                        onSubmitEditing={() => {
                          Keyboard.dismiss();
                        }}
                        onFocus={() => {
                          this.setState({ errorno: 0, activeinput: 1 });
                        }}
                        onChangeText={txt => {
                          this.setState({ message: txt });
                        }}
                      />
                    </View>
                    {/* Attach document*/}
                    <View style={styles.BottomLine}></View>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        marginTop: (mobileW * 3) / 100,
                        alignSelf: 'center',
                      }}>
                      <Image
                        style={{
                          width: (mobileW * 90) / 100,
                          height: (mobileW * 35) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.AttachDoc}></Image>
                    </View>
                    {/* ----------button---------- */}
                    <View
                      style={{
                        alignItems: 'center',
                        alignSelf: 'center',
                        marginTop: (mobileH * 4) / 100,
                      }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.setState({
                            sendOfferModal: false,
                            offerStatus: true,
                          });
                        }}>
                        <LinearGradient
                          style={styles.LinearButton}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text style={styles.Buttontxt}>
                            {Lang_chg.Send[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </KeyboardAwareScrollView>
              </View>
            </View>
          </Modal>
          {/* AskMoreInfo modal */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.askMoreInfoModal}
            onRequestClose={() => {
              this.setState({ askMoreInfoModal: false });
            }}>
            <View style={{ flex: 1, backgroundColor: '#00000090', opacity: 4 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.whiteColor }}
              />
              <StatusBar
                barStyle="dark-content"
                backgroundColor={Colors.whiteColor}
                hidden={false}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  width: mobileW,
                  // height:mobileH*30/100,
                  paddingBottom: (mobileH * 2) / 100,
                  paddingTop: (mobileH * 0.3) / 100,
                  backgroundColor: Colors.whiteColor,
                  position: 'absolute',
                  bottom: 0,
                  borderTopLeftRadius: (mobileW * 4) / 100,
                  borderTopRightRadius: (mobileW * 4) / 100,
                }}>
                {/* line */}
                <TouchableOpacity
                  onPress={() => this.setState({ askMoreInfoModal: false })}
                  style={{
                    width: (mobileW * 18) / 100,
                    height: (mobileW * 0.8) / 100,
                    backgroundColor: Colors.black_color,
                    marginTop: (mobileW * 2.5) / 100,
                    marginBottom: (mobileW * 12) / 100,
                    alignSelf: 'center',
                    borderRadius: (mobileW * 2) / 100,
                  }}></TouchableOpacity>
                <View
                  style={{ width: (mobileW * 85) / 100, alignSelf: 'center' }}>
                  <View>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        // marginTop:mobileW*4/100,
                      }}>
                      {Lang_chg.TransferPrice[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      {Lang_chg.expectedSalary[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      {Lang_chg.Note[config.language]}
                    </Text>
                    {/* <View style={{flexDirection:'row',marginTop:mobileW*4/100,}}>
                            <Text style={{fontFamily:Font.FontSemiBold,
                                        fontSize:mobileW*3.5/100,
                                        color:Colors.lightBlck,
                                        
                                        }}
                            >{Lang_chg.createQue[config.language]}
                            </Text>
                            <View style={{width:mobileW*7/100,marginTop:mobileW*0.7/100}}>
                            <Image resizeMode='contain'
                                style={{width: mobileW * 3.5/ 100,
                                        height: mobileW * 3.5/ 100,
                                        alignSelf:'center'

                                      }}
                              source={localimag.AddPhotoPlusIcon}>
                            </Image>
                            </View>
                        </View> */}
                  </View>

                  {/* <Text style={{fontFamily:Font.FontSemiBold,
                                      fontSize:mobileW*3/100,
                                      color:Colors.lightBlck,
                                      marginTop:mobileW*3/100,
                                    }}
                        >Q. Whats your experience with youth between Band 12 Years old and to experience the coaching methodology
                        </Text>
                        
                        <View style={{width:mobileW*90/100,
                                height:mobileW*0.5/100,
                                backgroundColor:Colors.lightGray,
                                marginTop:mobileW*8/100
                                }}>
                        </View> */}
                </View>
                <TouchableOpacity
                  onPress={() => {
                    // this.setState({askMoreInfoModal:false,sendQueStatus:true})
                    this.ask_more_information();
                  }}
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginBottom: (mobileW * 10) / 100,
                    marginTop: (mobileW * 10) / 100,
                    // position:'absolute',
                    // bottom:0
                  }}>
                  <LinearGradient
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 90) / 100,
                      paddingVertical: (mobileW * 2.5) / 100,
                      marginTop: (mobileW * 5) / 100,
                      marginBottom: (mobileW * 3) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}>
                      {Lang_chg.Send[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          {/* Schedule a meeting  modal */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.scheduleMeetingModal}
            onRequestClose={() => {
              this.setState({ scheduleMeetingModal: false });
            }}>
            <View style={{ flex: 1, backgroundColor: '#00000090', opacity: 4 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.whiteColor }}
              />
              <StatusBar
                barStyle="dark-content"
                backgroundColor={Colors.whiteColor}
                hidden={false}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  width: mobileW,
                  height: (mobileH * 50) / 100,
                  backgroundColor: Colors.whiteColor,
                  position: 'absolute',
                  bottom: 0,
                  borderTopLeftRadius: (mobileW * 4) / 100,
                  borderTopRightRadius: (mobileW * 4) / 100,
                }}>
                {/* line */}
                <TouchableOpacity
                  onPress={() => this.setState({ scheduleMeetingModal: false })}
                  style={{
                    width: (mobileW * 18) / 100,
                    height: (mobileW * 0.8) / 100,
                    backgroundColor: Colors.black_color,
                    marginTop: (mobileW * 2.5) / 100,
                    marginBottom: (mobileW * 12) / 100,
                    alignSelf: 'center',
                    borderRadius: (mobileW * 2) / 100,
                  }}></TouchableOpacity>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    bottom: 10,
                  }}>
                  {/* ----------Scheduled date---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                    }}>
                    {Lang_chg.scheduledDate[config.language]}
                  </Text>
                  <View style={styles.ViewText}>
                    <View style={{ width: '8%' }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 4) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.CalenderIcon}></Image>
                    </View>
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {Lang_chg.SelectDate[config.language]}
                    </Text>
                    <View style={{ width: '8%' }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 3) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.DownArrow}></Image>
                    </View>
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* ----------Scheduled Time---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 5) / 100,
                    }}>
                    {Lang_chg.scheduledTime[config.language]}
                  </Text>
                  <View style={styles.ViewText}>
                    <View style={{ width: '8%' }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 4) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.time}></Image>
                    </View>
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {Lang_chg.SelectTime[config.language]}
                    </Text>
                    <View style={{ width: '8%' }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 3) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.upArrow}></Image>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 3) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.DownArrow}></Image>
                    </View>
                  </View>
                  <View style={styles.BottomLine}></View>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    this.setState({
                      scheduleMeetingModal: false,
                      meetingStatus: true,
                    });
                  }}
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginBottom: (mobileW * 10) / 100,
                    marginTop: (mobileW * 10) / 100,
                  }}>
                  <LinearGradient
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 90) / 100,
                      paddingVertical: (mobileW * 2.5) / 100,
                      marginTop: (mobileW * 5) / 100,
                      marginBottom: (mobileW * 3) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}>
                      {Lang_chg.scheduled[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          {/* AskMoreInfo modal by recruiters */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.askMoreInfoModalbyRecruiter}
            onRequestClose={() => {
              this.setState({ askMoreInfoModal: false });
            }}>
            <View style={{ flex: 1, backgroundColor: '#00000090', opacity: 4 }}>
              <SafeAreaView
                style={{ flex: 0, backgroundColor: Colors.whiteColor }}
              />
              <StatusBar
                barStyle="dark-content"
                backgroundColor={Colors.whiteColor}
                hidden={false}
                translucent={false}
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  width: mobileW,
                  // height:mobileH*30/100,
                  paddingBottom: (mobileH * 2) / 100,
                  paddingTop: (mobileH * 0.3) / 100,
                  backgroundColor: Colors.whiteColor,
                  position: 'absolute',
                  bottom: 0,
                  borderTopLeftRadius: (mobileW * 4) / 100,
                  borderTopRightRadius: (mobileW * 4) / 100,
                }}>
                {/* line */}
                <TouchableOpacity
                  onPress={() =>
                    this.setState({ askMoreInfoModalbyRecruiter: false })
                  }
                  style={{
                    width: (mobileW * 18) / 100,
                    height: (mobileW * 0.8) / 100,
                    backgroundColor: Colors.black_color,
                    marginTop: (mobileW * 2.5) / 100,
                    marginBottom: (mobileW * 12) / 100,
                    alignSelf: 'center',
                    borderRadius: (mobileW * 2) / 100,
                  }}></TouchableOpacity>
                <View
                  style={{ width: (mobileW * 85) / 100, alignSelf: 'center' }}>
                  <View>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        // marginTop:mobileW*4/100,
                      }}>
                      {Lang_chg.TransferPrice[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      {Lang_chg.expectedSalary[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      {Lang_chg.Note[config.language]}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    this.ask_more_informationby_recruiter();
                  }}
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginBottom: (mobileW * 10) / 100,
                    marginTop: (mobileW * 10) / 100,
                    // position:'absolute',
                    // bottom:0
                  }}>
                  <LinearGradient
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 90) / 100,
                      paddingVertical: (mobileW * 2.5) / 100,
                      marginTop: (mobileW * 5) / 100,
                      marginBottom: (mobileW * 3) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}>
                      {Lang_chg.Send[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          {/* --------ask for more inf------ */}
          <RBSheet
            ref={ref => {
              this.ask_more_by_players = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 90) / 100}
            openDuration={250}
            animationType={'slide'}
            customStyles={{
              container: {
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: (mobileW * 4) / 100,
              },
              draggableIcon: {
                backgroundColor: '#000',
                width: (mobileW * 18) / 100,
                height: (mobileH * 0.5) / 100,
              },
            }}>
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexGrow: 1,
                width: mobileW,
                paddingBottom: (mobileH * 5) / 100,
              }}
              keyboardShouldPersistTaps="handled">
              <View
                style={{
                  width: (mobileW * 85) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileH * 2) / 100,
                }}>
                <View>
                  <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                      textAlign: 'center',
                      // marginTop:mobileW*4/100,
                    }}>
                    {Lang_chg.receiveFollowingInfo[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    {Lang_chg.TransferPrice[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    {Lang_chg.expectedSalary[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    {Lang_chg.Note[config.language]}
                  </Text>
                  {this.state.project_id == 0 && (
                    <View
                      style={{
                        flexDirection: 'row',
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3.5) / 100,
                          color: Colors.lightBlck,
                        }}>
                        {Lang_chg.createQue[config.language]}
                      </Text>
                      <TouchableOpacity
                        onPress={() => {
                          this.add_question();
                        }}
                        style={{
                          width: (mobileW * 7) / 100,
                          marginTop: (mobileW * 0.7) / 100,
                        }}>
                        <Image
                          resizeMode="contain"
                          style={{
                            width: (mobileW * 3.5) / 100,
                            height: (mobileW * 3.5) / 100,
                            alignSelf: 'center',
                          }}
                          source={localimag.AddPhotoPlusIcon}></Image>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
                {this.state.project_id == 0 && (
                  <>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        borderRadius: 7,
                        flexDirection: 'row',
                        marginTop: (mobileH * 1) / 100,
                      }}>
                      <TextInput
                        style={{
                          width: (mobileW * 80) / 100,
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontMedium,
                          //marginLeft: mobileW * 2 / 100,
                          height: (mobileW * 20) / 100,
                          textAlignVertical: 'top',
                          color: Colors.black_color,
                        }}
                        multiline={true}
                        maxLength={250}
                        placeholderTextColor={Colors.placeholder_color}
                        placeholder={Lang_chg.herecanCreate[config.language]}
                        keyboardType="default"
                        returnKeyLabel="done"
                        returnKeyType="done"
                        ref={input => {
                          this.mobilefield = input;
                        }}
                        onSubmitEditing={() => {
                          Keyboard.dismiss();
                        }}
                        onFocus={() => {
                          this.setState({ errorno: 0, activeinput: 1 });
                        }}
                        onChangeText={txt => {
                          this.setState({ question: txt });
                        }}
                        value={this.state.question}
                      />
                    </View>

                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 0.5) / 100,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 8) / 100,
                      }}></View>
                  </>
                )}
              </View>
              <TouchableOpacity
                onPress={() => {
                  this.ask_more_information();
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                  // position:'absolute',
                  // bottom:0
                }}>
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 2.5) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}>
                    {Lang_chg.Send[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
              {this.state.project_id == 0 && (
                <>
                  {this.state.question_arr != 'NA' && (
                    <FlatList
                      data={this.state.question_arr}
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingRight: (mobileW * 4) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View
                          style={{
                            width: (mobileW * 85) / 100,
                            alignSelf: 'center',
                            marginBottom: (mobileH * 1) / 100,
                          }}>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              color: Colors.lightBlck,
                              // marginTop:mobileW*5/100,
                              // }}>Q. Whats your experience with youth between Band 12 Years old and to experience the coaching methodology
                            }}>
                            Q. {item}
                          </Text>
                        </View>
                      )}
                    />
                  )}
                </>
              )}
            </KeyboardAwareScrollView>
          </RBSheet>
          {/* ------date picker------------ */}
          <RBSheet
            ref={ref => {
              this.DatePicker = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}>
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this._closeDatePicker();
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  Keyboard.dismiss(),
                    setTimeout(() => {
                      this.Select_date_check();
                    }, 200);
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_date)}
                onDateChange={date => this.setDate(date)}
                mode="date"
                minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>

          {/* ------------time picker-------- */}
          <RBSheet
            ref={ref => {
              this.TimePicker = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}>
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this._closeTimePicker();
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  Keyboard.dismiss(),
                    setTimeout(() => {
                      this.Select_time_check();
                    }, 200);
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_time)}
                onDateChange={time => this.setTime(time)}
                mode="time"
                //   minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>

          {/* ------------------send offer--------------- */}
          <RBSheet
            ref={ref => {
              this.RBSheet = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 70) / 100}
            openDuration={250}
            animationType={'slide'}
            customStyles={{
              container: {
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: (mobileW * 4) / 100,
              },
              draggableIcon: {
                backgroundColor: '#000',
                width: (mobileW * 18) / 100,
                height: (mobileH * 0.5) / 100,
              },
            }}>
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flex: 1,
                width: mobileW,
                paddingBottom: (mobileH * 30) / 100,
              }}
              keyboardShouldPersistTaps="handled">
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileW * 1) / 100,
                  borderTopLeftRadius: (mobileW * 18) / 100,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.4) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 6) / 100,
                  }}>
                  {Lang_chg.Note[config.language]}
                </Text>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    borderRadius: 7,
                    flexDirection: 'row',
                    marginTop: (mobileH * 0.5) / 100,
                  }}>
                  <View
                    style={{
                      width: '6%',
                      marginTop:
                        Platform.OS == 'android'
                          ? (mobileH * 1.5) / 100
                          : Font.NoteIosMarginTop,
                    }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.NotePen}></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 80) / 100,
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      marginLeft: (mobileW * 2) / 100,
                      height: 140,
                      textAlignVertical: 'top',
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.Note[config.language]}
                    keyboardType="default"
                    returnKeyLabel="done"
                    returnKeyType="done"
                    ref={input => {
                      this.mobilefield = input;
                    }}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    onFocus={() => {
                      this.setState({ errorno: 0, activeinput: 1 });
                    }}
                    onChangeText={txt => {
                      this.setState({ send_offer_note: txt });
                    }}
                  />
                </View>

                <View style={styles.BottomLine}></View>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    marginTop: (mobileW * 3) / 100,
                    alignSelf: 'center',
                  }}>
                  {this.state.filename != '' ? (
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => this.documentPickerFunc()}
                      style={{
                        height: (mobileW * 35) / 100,
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        backgroundColor: Colors.border_color,
                        paddingVertical: (mobileH * 7) / 100,
                        paddingHorizontal: (mobileW * 3) / 100,
                        borderRadius: (mobileW * 1.5) / 100,
                        borderStyle: 'dashed',
                        borderColor: Colors.greyColor,
                        borderWidth: (mobileW * 0.3) / 100,
                      }}>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                        {/*upload id proof box */}
                        <Image
                          resizeMode="contain"
                          source={localimag.pdfIcon}
                          style={{
                            alignSelf: 'center',
                            width: (mobileW * 10) / 100,
                            height: (mobileW * 10) / 100,
                          }}></Image>
                        <Text
                          style={{
                            color: Colors.greyColor,
                            fontFamily: Font.FontRegular,
                            fontSize: (mobileW * 3.7) / 100,
                          }}>
                          {this.state.filename}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 35) / 100,
                      }}
                      activeOpacity={0.9}
                      onPress={() => this.documentPickerFunc()}>
                      <Image
                        style={{
                          width: (mobileW * 90) / 100,
                          height: (mobileW * 35) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.AttachDoc}></Image>
                    </TouchableOpacity>
                  )}
                </View>

                <View
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: (mobileH * 4) / 100,
                  }}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      this.send_proposal();
                    }}>
                    <LinearGradient
                      style={[
                        styles.LinearButton,
                        { width: (mobileW * 90) / 100 },
                      ]}
                      start={{ x: 1, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                      <Text style={styles.Buttontxt}>
                        {Lang_chg.Send[config.language]}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAwareScrollView>
          </RBSheet>

          {/* --------------scheduled meeting--------- */}
          <RBSheet
            ref={ref => {
              this.RBSheet1 = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 50) / 100}
            openDuration={250}
            animationType={'slide'}
            customStyles={{
              container: {
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: (mobileW * 4) / 100,
              },
              draggableIcon: {
                backgroundColor: '#000',
                width: (mobileW * 18) / 100,
                height: (mobileH * 0.6) / 100,
              },
            }}>
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flex: 1,
                width: mobileW,
                paddingBottom: (mobileH * 5) / 100,
              }}
              keyboardShouldPersistTaps="handled">
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                }}>
                {/* ----------Scheduled date---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileH * 3) / 100,
                  }}>
                  {Lang_chg.scheduledDate[config.language]}
                </Text>
                <TouchableOpacity
                  // onPress={()=>this.DatePicker.open()}
                  onPress={() => {
                    this.RBSheet1.close();
                    setTimeout(() => {
                      this.DatePicker.open();
                    }, 500);
                  }}
                  style={styles.ViewText}>
                  <View style={{ width: '8%' }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.CalenderIcon}></Image>
                  </View>
                  {this.state.showDate != '' ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          color: Colors.black_color,
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {this.state.showDate}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {Lang_chg.SelectDate[config.language]}
                    </Text>
                  )}
                  <View style={{ width: '8%' }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.DownArrow}></Image>
                  </View>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
                {/* ----------Scheduled Time---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.scheduledTime[config.language]}
                </Text>
                <TouchableOpacity
                  // onPress={()=>{this.TimePicker.open()}}
                  onPress={() => {
                    this.RBSheet1.close();
                    setTimeout(() => {
                      this.TimePicker.open();
                    }, 500);
                  }}
                  style={styles.ViewText}>
                  <View style={{ width: '8%' }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.time}></Image>
                  </View>
                  {this.state.showTime != '' ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          color: Colors.black_color,
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {this.state.showTime}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}>
                      {Lang_chg.SelectTime[config.language]}
                    </Text>
                  )}
                  <View style={{ width: '8%' }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.upArrow}></Image>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.DownArrow}></Image>
                  </View>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
              </View>

              <TouchableOpacity
                onPress={() => {
                  this.RBSheet1.close(), this.schedule_meeting();
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}>
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 2.5) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}>
                    {Lang_chg.scheduled[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </KeyboardAwareScrollView>
          </RBSheet>

          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: 'center',
              flexDirection: 'row',
            }}>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('T_proposals')}
              style={{ width: (mobileW * 10) / 100, alignSelf: 'center' }}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.BackArrow}></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100, alignSelf: 'center' }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: 'center',
                }}>
                {Lang_chg.SoccerPlayerProfile[config.language]}
              </Text>
            </View>
            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: 'center' }}></View>
          </View>
          <ScrollView
            style={{ backgroundColor: '#fff' }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 20) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}>
            {/* ------------view for type 1------------- */}
            {this.state.type == 1 ? (
              <View style={{ width: (mobileW * 100) / 100, alignSelf: 'center' }}>
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {this.state.type == 1 && (
                    <Text
                      style={{
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 2) / 100,
                      }}>
                      {Lang_chg.project_detail[config.language]}
                    </Text>
                  )}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      marginTop: (mobileW * 2) / 100,
                    }}>
                    {this.state.position_name}
                  </Text>

                  {this.state.type == 2 && (
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: 'row',
                      }}>
                      <View style={{ width: (mobileW * 4) / 100 }}>
                        <Image
                          source={{
                            uri: config.img_url + this.state.nationality_image,
                          }}
                          style={{
                            height: (mobileW * 3.5) / 100,
                            width: (mobileW * 3.5) / 100,
                            marginTop: (mobileW * 1.3) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 15) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.7) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.nationality_name}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
                {/* player details */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.greyColor,
                      marginTop: (mobileH * 0.5) / 100,
                      lineHeight: (mobileW * 4.5) / 100,
                    }}>
                    {this.state.description}
                  </Text>
                </View>
                {/*  */}
                <View
                  style={{
                    width: mobileW,
                    height: (mobileW * 0.7) / 100,
                    backgroundColor: Colors.lightGray,
                    marginTop: (mobileH * 1.5) / 100,
                    marginBottom: (mobileH * 1.5) / 100,
                    alignSelf: 'center',
                  }}></View>
                <View
                  style={{ alignSelf: 'center', width: (mobileW * 90) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                    }}>
                    {Lang_chg.sub_by_player[config.language]}
                  </Text>
                </View>
                <LinearGradient
                  colors={['#E9F2DF', Colors.whiteColor]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{
                    backgroundColor: Colors.theme_color,
                    paddingVertical: (mobileH * 2) / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    //paddingBottom: mobileH * 2.5 / 100,
                    marginTop: (mobileW * 3) / 100,
                    borderWidth: 1,
                    borderColor: Colors.lightGreen1,
                    borderRadius: (mobileW * 1.5) / 100,
                  }}>
                  {/*  */}
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      flexDirection: 'row',
                      marginBottom: (mobileW * 1) / 100,
                      alignSelf: 'center',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                      }}>
                      <Image
                        source={{
                          uri: config.img_url + this.state.player_image,
                        }}
                        style={{
                          height: (mobileW * 12) / 100,
                          width: (mobileW * 12) / 100,
                          borderRadius: (mobileW * 6) / 100,
                        }}
                      />
                    </View>
                    <View
                      style={{
                        width: (mobileW * 50) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          //marginTop: mobileH * 0.5 / 100
                        }}>
                        {this.state.player_name}, {this.state.player_age}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.greentabbottom,
                          marginTop: (mobileW * 0.5) / 100,
                        }}>
                        {this.state.player_position_name}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: 'row',
                      }}>
                      <View
                        style={{
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 1) / 100,
                        }}>
                        <Image
                          source={{
                            uri:
                              config.img_url +
                              this.state.player_nationality_image,
                          }}
                          style={{
                            height: (mobileW * 3.5) / 100,
                            width: (mobileW * 3.5) / 100,
                            marginTop: (mobileW * 1.3) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 15) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.7) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.player_nationality_name}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {/*  */}
                </LinearGradient>
                {/* {this.state.proposal_status >=1 &&  */}
                {this.state.transfer_owner_note != '' && (
                  <View>
                    {/* contract period */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 5) / 100,
                        }}>
                        {Lang_chg.CurrentContractPeriod[config.language]}
                      </Text>
                    </View>
                    {/* date */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        paddingVertical: (mobileW * 2.5) / 100,
                      }}>
                      <View style={{ width: (mobileW * 6) / 100 }}>
                        <Image
                          source={localimag.CalenderIcon}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 60) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.greyColor,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.contract_period_from_date} to{' '}
                          {this.state.contract_period_to_date}
                        </Text>
                      </View>
                    </View>
                    {/* line */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 0.5) / 100,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 1) / 100,
                        alignSelf: 'center',
                      }}></View>
                    {/* contract period */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.playerOwnsthePass[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 2) / 100,
                        }}>
                        {this.state.transfer_owner_percentage}%
                      </Text>
                    </View>
                    {/* player details */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 1) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.explancurrentSituation[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.greyColor,
                          marginTop: (mobileH * 0.5) / 100,
                          lineHeight: (mobileW * 4.5) / 100,
                        }}>
                        {this.state.transfer_owner_note}
                      </Text>
                    </View>
                  </View>
                )}

                {/* Ask more info and reject btn */}
                {this.state.proposal_status == 0 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 3) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 33) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() =>
                        // this.setState({askMoreInfoModal:true})
                        {
                          this.state.type == 2
                            ? this.setState({ askMoreInfoModal: true })
                            : this.ask_more_by_players.open();
                        }
                        }
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 32) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.AskMoreInformation[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: 'center',
                      }}>
                      <View
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}>
                        <TouchableOpacity
                          // onPress={() => this.props.navigation.navigate('ProposalsDetails',{tabStatus:this.state.Tab})}
                          onPress={() => this.select_reject(7)}
                          activeOpacity={0.7}
                          style={{
                            paddingVertical: (mobileH * 0.6) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                )}

                {/* --------------------------------------------------------------- */}
                {this.state.proposal_status > 2 &&
                  this.state.info_sub_by_player.transfer_price != 0 &&
                  this.state.info_sub_by_player.salary != 0 &&
                  this.state.proposal_status != 7 && (
                    <View>
                      {/* line */}

                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          marginTop: (mobileW * 5) / 100,
                          alignSelf: 'center',
                        }}></View>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 4) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            marginTop: (mobileW * 4) / 100,
                          }}>
                          {Lang_chg.moreInfo[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 4) / 100,
                          }}>
                          {Lang_chg.TransferPrice[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3.3) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 1) / 100,
                          }}>
                          $ {this.state.info_sub_by_player.transfer_price}
                        </Text>
                        {/* line */}
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            height: 1,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 3) / 100,
                            alignSelf: 'center',
                          }}></View>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          {Lang_chg.expectedSalary[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3.3) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 1) / 100,
                          }}>
                          $ {this.state.info_sub_by_player.salary}
                        </Text>

                        <View>
                          {this.state.question_arr != 'NA' && (
                            <View>
                              <View
                                style={{
                                  width: (mobileW * 90) / 100,
                                  height: (mobileW * 0.5) / 100,
                                  backgroundColor: Colors.lightGray,
                                  marginTop: (mobileW * 1) / 100,
                                  alignSelf: 'center',
                                }}></View>

                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 3) / 100,
                                }}>
                                {Lang_chg.que[config.language]}
                              </Text>
                              <FlatList
                                data={this.state.question_arr}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{
                                  paddingRight: (mobileW * 4) / 100,
                                }}
                                renderItem={({ item, index }) => (
                                  <View
                                    style={{
                                      width: (mobileW * 90) / 100,

                                      marginTop: (mobileH * 1) / 100,
                                    }}>
                                    <Text
                                      style={{
                                        fontFamily: Font.FontSemiBold,
                                        fontSize: (mobileW * 3.4) / 100,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      {item.questions}
                                    </Text>
                                    <Text
                                      style={{
                                        fontFamily: Font.FontMedium,
                                        fontSize: (mobileW * 3) / 100,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 2) / 100,
                                      }}>
                                      {item.answers}
                                    </Text>
                                  </View>
                                )}
                              />
                            </View>
                          )}
                        </View>
                        {/* line */}
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            height: 1,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 3) / 100,
                            alignSelf: 'center',
                          }}></View>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          {Lang_chg.Note[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3) / 100,
                            color: Colors.black_color,
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {this.state.info_sub_by_player.note}
                        </Text>
                      </View>
                      {/* offer view */}

                      <View>
                        <View
                          style={{
                            width: (mobileW * 100) / 100,
                            height: (mobileW * 0.5) / 100,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 4) / 100,
                            alignSelf: 'center',
                          }}></View>
                      </View>
                    </View>
                  )}
                {/* ******************************************************************* */}
                {this.state.type == 2 && (
                  <>
                    {this.state.proposal_status == 3 && (
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          flexDirection: 'row',
                          marginTop: (mobileW * 3) / 100,
                        }}>
                        {/* send offer btn */}
                        <View
                          style={{
                            width: (mobileW * 25) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            onPress={() =>
                              // this.setState({ sendOfferModal: true })
                              this.RBSheet.open()
                            }
                            style={{
                              width: (mobileW * 30) / 100,
                              marginTop: (mobileW * 1) / 100,
                            }}
                            activeOpacity={0.7}>
                            <LinearGradient
                              style={{
                                paddingVertical: (mobileH * 1.3) / 100,
                                borderRadius: (mobileW * 8) / 100,
                                width: (mobileW * 23) / 100,
                              }}
                              start={{ x: 1, y: 0 }}
                              end={{ x: 1, y: 1 }}
                              colors={[
                                Colors.ButtonGreen,
                                Colors.ButtonYellow,
                              ]}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.whiteColor,
                                  textAlign: 'center',
                                }}>
                                {Lang_chg.SendOffer[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </View>
                        {/* send counter offer btn */}
                        <View
                          style={{
                            width: (mobileW * 20) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            onPress={() => this.select_reject(7)}
                            style={{
                              width: (mobileW * 20) / 100,
                              marginTop: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 1.1) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              borderColor: Colors.redColor,
                              borderWidth: 1,
                            }}
                            activeOpacity={0.7}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.RedColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                    {this.state.proposal_status > 3 && (
                      <>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                          }}>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 4) / 100,
                              color: Colors.black_color,
                              marginTop: (mobileW * 5) / 100,
                            }}>
                            {Lang_chg.offerSendByMe[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              color: Colors.black_color,
                              marginTop: (mobileW * 5) / 100,
                            }}>
                            {Lang_chg.Note[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {this.state.offer_letter_arr.offer_letter_note}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Linking.openURL(
                              config.pdf_url +
                              this.state.offer_letter_arr.letter_pdf,
                            );
                          }}
                          activeOpacity={1}
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            borderColor: Colors.greyColor,
                            borderWidth: 1,
                            borderRadius: (mobileW * 1) / 100,
                            flexDirection: 'row',
                            paddingVertical: (mobileW * 2) / 100,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 15) / 100,
                              alignSelf: 'center',
                            }}>
                            <Image
                              source={localimag.pdfIcon}
                              style={{
                                height: (mobileW * 8) / 100,
                                width: (mobileW * 8) / 100,
                                alignSelf: 'center',
                              }}></Image>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 70) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3) / 100,
                                color: Colors.lightBlck,
                              }}>
                              {this.state.offer_letter_arr.letter_pdf}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 2.4) / 100,
                                color: Colors.greyColor,
                              }}>
                              {this.state.offer_letter_arr.size}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </>
                    )}
                    {this.state.proposal_status > 4 &&
                      this.state.counter_letter_arr != 'NA' && (
                        <>
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 4) / 100,
                                color: Colors.greentabbottom,
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              {Lang_chg.offerSendByPlayer[config.language]}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                color: Colors.black_color,
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              {Lang_chg.Note[config.language]}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.lightBlck,
                                marginTop: (mobileW * 2) / 100,
                              }}>
                              {
                                this.state.counter_letter_arr
                                  .counter_letter_note
                              }
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() => {
                              Linking.openURL(
                                config.pdf_url +
                                this.state.counter_letter_arr
                                  .counter_letter_pdf,
                              );
                            }}
                            activeOpacity={1}
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              borderColor: Colors.greyColor,
                              borderWidth: 1,
                              borderRadius: (mobileW * 1) / 100,
                              flexDirection: 'row',
                              paddingVertical: (mobileW * 2) / 100,
                              marginTop: (mobileW * 3) / 100,
                            }}>
                            <View
                              style={{
                                width: (mobileW * 15) / 100,
                                alignSelf: 'center',
                              }}>
                              <Image
                                source={localimag.pdfIcon}
                                style={{
                                  height: (mobileW * 8) / 100,
                                  width: (mobileW * 8) / 100,
                                  alignSelf: 'center',
                                }}></Image>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 70) / 100,
                                alignSelf: 'center',
                              }}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3) / 100,
                                  color: Colors.lightBlck,
                                }}>
                                {' '}
                                {
                                  this.state.counter_letter_arr
                                    .counter_letter_pdf
                                }
                              </Text>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 2.4) / 100,
                                  color: Colors.greyColor,
                                }}>
                                {this.state.counter_letter_arr.size}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </>
                      )}
                  </>
                )}

                {/* Schedule meeting and reject btn */}
                {(this.state.proposal_status == 6 ||
                  (this.state.type == 1 &&
                    this.state.proposal_status == 3)) && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      <View
                        style={{
                          width: (mobileW * 33) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => {
                            this.RBSheet1.open();
                          }}
                          activeOpacity={0.7}>
                          <LinearGradient
                            style={{
                              paddingVertical: (mobileH * 0.8) / 100,
                              //justifyContent:'flex-end',
                              //alignItems: 'center',
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 32) / 100,
                            }}
                            start={{ x: 1, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.whiteColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.schedule_a_Meeting[config.language]}
                            </Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 40) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => this.select_reject(7)}
                          activeOpacity={0.7}>
                          <TouchableOpacity
                            style={{
                              paddingVertical: (mobileH * 0.6) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 18) / 100,
                              borderColor: Colors.pitch,
                              borderWidth: 1,
                              borderRadius: (mobileW * 4) / 100,
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.DrakPink,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}

                {(this.state.proposal_status >= 8 ||
                  this.state.meeting_arr != 'NA') && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.DarkGreen,
                        }}>
                        {Lang_chg.scheduled_Meeting[config.language]}
                      </Text>
                      <View style={{ flexDirection: 'row' }}>
                        <View style={{ width: (mobileW * 70) / 100 }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 3.4) / 100,
                              fontFamily: Font.FontMedium,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {Lang_chg.meetingScheduledOn[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontSize: (mobileW * 3.6) / 100,
                              fontFamily: Font.FontBold,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {this.state.meeting_arr.scheduled_date},{' '}
                            {this.state.meeting_arr.scheduled_time}
                          </Text>
                        </View>

                        {/* {this.state.proposal_status == 10 && ( */}
                        <TouchableOpacity
                          onPress={() => {
                            this.generateUniqueId()
                            // this.getRoomDetails()
                          }
                          }
                          style={{
                            width: (mobileW * 20) / 100,
                            justifyContent: 'center',
                          }}>
                          <Image
                            style={{
                              width: (mobileW * 9) / 100,
                              height: (mobileW * 9) / 100,
                              resizeMode: 'contain',
                              alignSelf: 'center',
                            }}
                            source={localimag.camaragreen}></Image>
                        </TouchableOpacity>
                        {/* )} */}
                        {this.state.proposal_status == 8 && (
                          <TouchableOpacity
                            onPress={() => {
                              this.RBSheet1.open();
                            }}
                            activeOpacity={0.7}
                            style={{
                              width: (mobileW * 14) / 100,
                              height: (mobileW * 6) / 100,
                              borderWidth: 1,
                              borderColor: Colors.greentabbottom,
                              borderRadius: (mobileW * 5) / 100,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.8) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.DarkGreen,
                              }}>
                              {Lang_chg.edit_txt[config.language]}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  )}

                {this.state.proposal_status == 11 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 3) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 33) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => {
                          this.RBSheet1.open();
                        }}
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 32) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.scheduleAnotherMeet[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => this.select_reject(7)}
                        activeOpacity={0.7}>
                        <TouchableOpacity
                          style={{
                            paddingVertical: (mobileH * 0.6) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                {/* select player */}
                {this.state.proposal_status == 12 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 3) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 33) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => {
                          this.select_reject(9);
                        }}
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 32) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.SelectPlayer[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => this.select_reject(7)}
                        activeOpacity={0.7}>
                        <TouchableOpacity
                          style={{
                            paddingVertical: (mobileH * 0.6) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                {/* --------------------------------------------------------------- */}
                {this.state.proposal_status == 9 && (
                  <View
                    style={{
                      width: mobileW,

                      justifyContent: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 3) / 100,
                      backgroundColor: Colors.ButtonGreen,
                      paddingVertical: (mobileH * 1.5) / 100,
                    }}>
                    <Image
                      resizeMode="contain"
                      source={localimag.checkHired}
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                      }}></Image>
                    <Text
                      style={{
                        marginLeft: (mobileW * 2) / 100,
                        fontFamily: Font.FontMedium,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.whiteColor,
                      }}>
                      {Lang_chg.selecetd_txt}
                    </Text>
                  </View>
                )}
                {this.state.proposal_status == 7 && (
                  <View
                    style={{
                      width: mobileW,

                      justifyContent: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 3) / 100,
                      backgroundColor: Colors.LightRed1,
                      paddingVertical: (mobileH * 1.5) / 100,
                    }}>
                    <Text
                      style={{
                        marginLeft: (mobileW * 2) / 100,
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.redColor,
                      }}>
                      {Lang_chg.Rejected_txt}
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              <View style={{ width: (mobileW * 100) / 100, alignSelf: 'center' }}>
                {/* ------------view for type 2------------- */}

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {this.state.type == 1 && (
                    <Text
                      style={{
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 2) / 100,
                      }}>
                      {Lang_chg.project_detail[config.language]}
                    </Text>
                  )}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      marginTop: (mobileW * 2) / 100,
                    }}>
                    {this.state.position_name}
                  </Text>

                  {this.state.type == 2 && (
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: 'row',
                      }}>
                      <View style={{ width: (mobileW * 4) / 100 }}>
                        <Image
                          source={{
                            uri: config.img_url + this.state.nationality_image,
                          }}
                          style={{
                            height: (mobileW * 3.5) / 100,
                            width: (mobileW * 3.5) / 100,
                            marginTop: (mobileW * 1.3) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 15) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.7) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.nationality_name}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
                {/* player details */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.greyColor,
                      marginTop: (mobileH * 0.5) / 100,
                      lineHeight: (mobileW * 4.5) / 100,
                    }}>
                    {this.state.description}
                  </Text>
                </View>
                {/*  */}
                <View
                  style={{
                    width: mobileW,
                    height: (mobileW * 0.7) / 100,
                    backgroundColor: Colors.lightGray,
                    marginTop: (mobileH * 1.5) / 100,
                    marginBottom: (mobileH * 1.5) / 100,
                    alignSelf: 'center',
                  }}></View>
                <View
                  style={{ alignSelf: 'center', width: (mobileW * 90) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                    }}>
                    {Lang_chg.sub_by_player[config.language]}
                  </Text>
                </View>
                <LinearGradient
                  colors={['#E9F2DF', Colors.whiteColor]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{
                    backgroundColor: Colors.theme_color,
                    paddingVertical: (mobileH * 2) / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    //paddingBottom: mobileH * 2.5 / 100,
                    marginTop: (mobileW * 3) / 100,
                    borderWidth: 1,
                    borderColor: Colors.lightGreen1,
                    borderRadius: (mobileW * 1.5) / 100,
                  }}>
                  {/*  */}
                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      flexDirection: 'row',
                      marginBottom: (mobileW * 1) / 100,
                      alignSelf: 'center',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                      }}>
                      <Image
                        source={{
                          uri: config.img_url + this.state.player_image,
                        }}
                        style={{
                          height: (mobileW * 12) / 100,
                          width: (mobileW * 12) / 100,
                          borderRadius: (mobileW * 6) / 100,
                        }}
                      />
                    </View>
                    <View
                      style={{
                        width: (mobileW * 50) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          //marginTop: mobileH * 0.5 / 100
                        }}>
                        {this.state.player_name}, {this.state.player_age}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.greentabbottom,
                          marginTop: (mobileW * 0.5) / 100,
                        }}>
                        {this.state.player_position_name}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: 'row',
                      }}>
                      <View
                        style={{
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 1) / 100,
                        }}>
                        <Image
                          source={{
                            uri:
                              config.img_url +
                              this.state.player_nationality_image,
                          }}
                          style={{
                            height: (mobileW * 3.5) / 100,
                            width: (mobileW * 3.5) / 100,
                            marginTop: (mobileW * 1.3) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 15) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.7) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.player_nationality_name}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {/*  */}
                </LinearGradient>
                {/* {this.state.proposal_status >=1 &&  */}
                {this.state.transfer_owner_note != '' && (
                  <View>
                    {/* contract period */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 5) / 100,
                        }}>
                        {Lang_chg.CurrentContractPeriod[config.language]}
                      </Text>
                    </View>
                    {/* date */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        paddingVertical: (mobileW * 2.5) / 100,
                      }}>
                      <View style={{ width: (mobileW * 6) / 100 }}>
                        <Image
                          source={localimag.CalenderIcon}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}></Image>
                      </View>
                      <View style={{ width: (mobileW * 60) / 100 }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.greyColor,
                            marginTop: (mobileH * 0.5) / 100,
                          }}>
                          {this.state.contract_period_from_date} to{' '}
                          {this.state.contract_period_to_date}
                        </Text>
                      </View>
                    </View>
                    {/* line */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 0.5) / 100,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 1) / 100,
                        alignSelf: 'center',
                      }}></View>
                    {/* transfer Owner */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.playerOwnsthePass[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 2) / 100,
                        }}>
                        {this.state.transfer_owner_percentage}%
                      </Text>
                    </View>
                    {/* player details */}
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 1) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.explancurrentSituation[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.greyColor,
                          marginTop: (mobileH * 0.5) / 100,
                          lineHeight: (mobileW * 4.5) / 100,
                        }}>
                        {this.state.transfer_owner_note}
                      </Text>
                    </View>
                  </View>
                )}
                {/* Ask more info and reject btn */}
                {this.state.proposal_status == 1 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 3) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 33) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() =>
                        // this.setState({askMoreInfoModal:true})
                        {
                          this.state.type == 2
                            ? this.setState({ askMoreInfoModal: true })
                            : this.ask_more_by_players.open();
                        }
                        }
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 32) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.AskMoreInformation[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: 'center',
                      }}>
                      <View
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}>
                        <TouchableOpacity
                          // onPress={() => this.props.navigation.navigate('ProposalsDetails',{tabStatus:this.state.Tab})}
                          onPress={() => this.select_reject(7)}
                          activeOpacity={0.7}
                          style={{
                            paddingVertical: (mobileH * 0.6) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                )}
                {this.state.proposal_status > 2 &&
                  this.state.info_sub_by_player.transfer_price != null &&
                  this.state.info_sub_by_player.salary && (
                    <View>
                      {/* line */}

                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          marginTop: (mobileW * 5) / 100,
                          alignSelf: 'center',
                        }}></View>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 4) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            marginTop: (mobileW * 4) / 100,
                          }}>
                          {Lang_chg.moreInfo[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 4) / 100,
                          }}>
                          {Lang_chg.TransferPrice[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3.3) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 1) / 100,
                          }}>
                          $ {this.state.info_sub_by_player.transfer_price}
                        </Text>
                        {/* line */}
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            height: 1,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 3) / 100,
                            alignSelf: 'center',
                          }}></View>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          {Lang_chg.expectedSalary[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3.3) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 1) / 100,
                          }}>
                          $ {this.state.info_sub_by_player.salary}
                        </Text>

                        <View>
                          {this.state.question_arr != 'NA' && (
                            <View>
                              <View
                                style={{
                                  width: (mobileW * 90) / 100,
                                  height: (mobileW * 0.5) / 100,
                                  backgroundColor: Colors.lightGray,
                                  marginTop: (mobileW * 1) / 100,
                                  alignSelf: 'center',
                                }}></View>

                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 3) / 100,
                                }}>
                                {Lang_chg.que[config.language]}
                              </Text>
                              <FlatList
                                data={this.state.question_arr}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{
                                  paddingRight: (mobileW * 4) / 100,
                                }}
                                renderItem={({ item, index }) => (
                                  <View
                                    style={{
                                      width: (mobileW * 90) / 100,

                                      marginTop: (mobileH * 1) / 100,
                                    }}>
                                    <Text
                                      style={{
                                        fontFamily: Font.FontSemiBold,
                                        fontSize: (mobileW * 3.4) / 100,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      {item.questions}
                                    </Text>
                                    <Text
                                      style={{
                                        fontFamily: Font.FontMedium,
                                        fontSize: (mobileW * 3) / 100,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 2) / 100,
                                      }}>
                                      {item.answers}
                                    </Text>
                                  </View>
                                )}
                              />
                            </View>
                          )}
                        </View>
                        {/* line */}
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            height: 1,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 3) / 100,
                            alignSelf: 'center',
                          }}></View>
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          {Lang_chg.Note[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3) / 100,
                            color: Colors.black_color,
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {this.state.info_sub_by_player.note}
                        </Text>
                      </View>
                      {/* offer view */}

                      <View>
                        <View
                          style={{
                            width: (mobileW * 100) / 100,
                            height: (mobileW * 0.5) / 100,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 4) / 100,
                            alignSelf: 'center',
                          }}></View>
                      </View>
                    </View>
                  )}

                {this.state.type == 2 && (
                  <>
                    {this.state.proposal_status == 3 && (
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          flexDirection: 'row',
                          marginTop: (mobileW * 3) / 100,
                        }}>
                        {/* send offer btn */}
                        <View
                          style={{
                            width: (mobileW * 25) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            onPress={() =>
                              // this.setState({ sendOfferModal: true })
                              this.RBSheet.open()
                            }
                            style={{
                              width: (mobileW * 30) / 100,
                              marginTop: (mobileW * 1) / 100,
                            }}
                            activeOpacity={0.7}>
                            <LinearGradient
                              style={{
                                paddingVertical: (mobileH * 1.3) / 100,
                                borderRadius: (mobileW * 8) / 100,
                                width: (mobileW * 23) / 100,
                              }}
                              start={{ x: 1, y: 0 }}
                              end={{ x: 1, y: 1 }}
                              colors={[
                                Colors.ButtonGreen,
                                Colors.ButtonYellow,
                              ]}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.whiteColor,
                                  textAlign: 'center',
                                }}>
                                {Lang_chg.SendOffer[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </View>
                        {/* send counter offer btn */}
                        <View
                          style={{
                            width: (mobileW * 20) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            onPress={() => this.select_reject(7)}
                            style={{
                              width: (mobileW * 20) / 100,
                              marginTop: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 1.1) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              borderColor: Colors.redColor,
                              borderWidth: 1,
                            }}
                            activeOpacity={0.7}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.RedColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                    {this.state.proposal_status > 3 && (
                      <>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                          }}>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 4) / 100,
                              color: Colors.black_color,
                              marginTop: (mobileW * 5) / 100,
                            }}>
                            {Lang_chg.offerSendByMe[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              color: Colors.black_color,
                              marginTop: (mobileW * 5) / 100,
                            }}>
                            {Lang_chg.Note[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.3) / 100,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {this.state.offer_letter_arr.offer_letter_note}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Linking.openURL(
                              config.pdf_url +
                              this.state.offer_letter_arr.letter_pdf,
                            );
                          }}
                          activeOpacity={1}
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            borderColor: Colors.greyColor,
                            borderWidth: 1,
                            borderRadius: (mobileW * 1) / 100,
                            flexDirection: 'row',
                            paddingVertical: (mobileW * 2) / 100,
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 15) / 100,
                              alignSelf: 'center',
                            }}>
                            <Image
                              source={localimag.pdfIcon}
                              style={{
                                height: (mobileW * 8) / 100,
                                width: (mobileW * 8) / 100,
                                alignSelf: 'center',
                              }}></Image>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 70) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3) / 100,
                                color: Colors.lightBlck,
                              }}>
                              {this.state.offer_letter_arr.letter_pdf}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 2.4) / 100,
                                color: Colors.greyColor,
                              }}>
                              {this.state.offer_letter_arr.size}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </>
                    )}
                    {this.state.proposal_status > 4 &&
                      this.state.counter_letter_arr != 'NA' && (
                        <>
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 4) / 100,
                                color: Colors.greentabbottom,
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              {Lang_chg.offerSendByPlayer[config.language]}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                color: Colors.black_color,
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              {Lang_chg.Note[config.language]}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.lightBlck,
                                marginTop: (mobileW * 2) / 100,
                              }}>
                              {
                                this.state.counter_letter_arr
                                  .counter_letter_note
                              }
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() => {
                              Linking.openURL(
                                config.pdf_url +
                                this.state.counter_letter_arr
                                  .counter_letter_pdf,
                              );
                            }}
                            activeOpacity={1}
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              borderColor: Colors.greyColor,
                              borderWidth: 1,
                              borderRadius: (mobileW * 1) / 100,
                              flexDirection: 'row',
                              paddingVertical: (mobileW * 2) / 100,
                              marginTop: (mobileW * 3) / 100,
                            }}>
                            <View
                              style={{
                                width: (mobileW * 15) / 100,
                                alignSelf: 'center',
                              }}>
                              <Image
                                source={localimag.pdfIcon}
                                style={{
                                  height: (mobileW * 8) / 100,
                                  width: (mobileW * 8) / 100,
                                  alignSelf: 'center',
                                }}></Image>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 70) / 100,
                                alignSelf: 'center',
                              }}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3) / 100,
                                  color: Colors.lightBlck,
                                }}>
                                {' '}
                                {
                                  this.state.counter_letter_arr
                                    .counter_letter_pdf
                                }
                              </Text>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 2.4) / 100,
                                  color: Colors.greyColor,
                                }}>
                                {this.state.counter_letter_arr.size}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </>
                      )}
                  </>
                )}
                {/* Schedule meeting and reject btn */}
                {(this.state.proposal_status == 5 ||
                  this.state.proposal_status == 6) && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      <View
                        style={{
                          width: (mobileW * 33) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => {
                            this.RBSheet1.open();
                          }}
                          activeOpacity={0.7}>
                          <LinearGradient
                            style={{
                              paddingVertical: (mobileH * 0.8) / 100,
                              //justifyContent:'flex-end',
                              //alignItems: 'center',
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 32) / 100,
                            }}
                            start={{ x: 1, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.whiteColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.schedule_a_Meeting[config.language]}
                            </Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 40) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => this.select_reject(7)}
                          activeOpacity={0.7}>
                          <TouchableOpacity
                            onPress={() => this.select_reject(7)}
                            style={{
                              paddingVertical: (mobileH * 0.6) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 18) / 100,
                              borderColor: Colors.pitch,
                              borderWidth: 1,
                              borderRadius: (mobileW * 4) / 100,
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.DrakPink,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}

                {(this.state.proposal_status >= 8 ||
                  this.state.meeting_arr != 'NA') && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.DarkGreen,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.scheduled_Meeting[config.language]}
                      </Text>
                      <View style={{ flexDirection: 'row' }}>
                        <View style={{ width: (mobileW * 70) / 100 }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 3.4) / 100,
                              fontFamily: Font.FontMedium,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {Lang_chg.meetingScheduledOn[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontSize: (mobileW * 3.6) / 100,
                              fontFamily: Font.FontBold,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {this.state.meeting_arr.scheduled_date},{' '}
                            {this.state.meeting_arr.scheduled_time}
                          </Text>
                        </View>

                        {/* {this.state.proposal_status == 10 && ( */}
                        <TouchableOpacity
                          onPress={() => {
                            this.generateUniqueId()
                            // this.getRoomDetails()
                          }}
                          style={{
                            width: (mobileW * 20) / 100,
                            justifyContent: 'center',
                          }}>
                          <Image
                            style={{
                              width: (mobileW * 9) / 100,
                              height: (mobileW * 9) / 100,
                              resizeMode: 'contain',
                              alignSelf: 'center',
                              //marginTop:mobileW*2/100
                            }}
                            source={localimag.camaragreen}></Image>
                        </TouchableOpacity>
                        {/* )} */}
                        {this.state.proposal_status == 8 && (
                          <TouchableOpacity
                            onPress={() => {
                              this.RBSheet1.open();
                            }}
                            activeOpacity={0.7}
                            style={{
                              width: (mobileW * 14) / 100,
                              height: (mobileW * 6) / 100,
                              borderWidth: 1,
                              borderColor: Colors.greentabbottom,
                              borderRadius: (mobileW * 5) / 100,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.8) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.DarkGreen,
                              }}>
                              {Lang_chg.edit_txt[config.language]}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  )}

                {this.state.proposal_status == 11 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 3) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 37) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 37) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => {
                          this.RBSheet1.open();
                        }}
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 35) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.scheduleAnotherMeet[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => this.select_reject(7)}
                        activeOpacity={0.7}>
                        <TouchableOpacity
                          style={{
                            paddingVertical: (mobileH * 0.6) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {
                  this.state.proposal_status == 12 && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      <View
                        style={{
                          width: (mobileW * 33) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => {
                            this.select_reject(9);
                          }}
                          activeOpacity={0.7}>
                          <LinearGradient
                            style={{
                              paddingVertical: (mobileH * 0.8) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 32) / 100,
                            }}
                            start={{ x: 1, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.whiteColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.SelectPlayer[config.language]}
                            </Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 40) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 30) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}
                          onPress={() => this.select_reject(7)}
                          activeOpacity={0.7}>
                          <TouchableOpacity
                            style={{
                              paddingVertical: (mobileH * 0.6) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              width: (mobileW * 18) / 100,
                              borderColor: Colors.pitch,
                              borderWidth: 1,
                              borderRadius: (mobileW * 4) / 100,
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.DrakPink,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Reject[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )
                  // <View   style={{width:mobileW*90/100,
                  //                 alignSelf:'center',
                  //                 flexDirection:'row',
                  //                 marginTop:mobileW*3/100,
                  //                 }}>
                  //     <View style={{width:mobileW*33/100,alignSelf:'center'}}>
                  //         <TouchableOpacity style={{width:mobileW*30/100,marginTop:mobileW*1/100}}
                  //             onPress={() => {this.setState({askMoreInfoModalbyRecruiter:true})}}
                  //             activeOpacity={0.7}>
                  //         <LinearGradient
                  //             style={{paddingVertical: mobileH * 0.8 / 100,
                  //                     borderRadius: mobileW * 8 / 100,
                  //                     width:mobileW*32/100,
                  //                     }}
                  //             start={{ x: 1, y: 0 }}
                  //             end={{ x: 1, y: 1 }}
                  //             colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  //             >
                  //             <Text   style={{fontSize: mobileW * 2.5 / 100,
                  //                             fontFamily: Font.FontSemiBold,
                  //                             color: Colors.whiteColor,
                  //                             textAlign:'center',
                  //                             }}>{Lang_chg.AskMoreInformation[config.language]}
                  //             </Text>
                  //         </LinearGradient>
                  //         </TouchableOpacity>
                  //     </View>
                  //     <View style={{width:mobileW*40/100,alignSelf:'center'}}>
                  //         <TouchableOpacity style={{width:mobileW*30/100,marginTop:mobileW*1/100}}
                  //             onPress={() => this.select_reject(7)}
                  //             activeOpacity={0.7}>
                  //             <TouchableOpacity
                  //                 style={{paddingVertical: mobileH * 0.6 / 100,
                  //                         borderRadius: mobileW * 8 / 100,
                  //                         width:mobileW*18/100,
                  //                         borderColor:Colors.pitch,
                  //                         borderWidth:1,
                  //                         borderRadius:mobileW*4/100,
                  //                     }}>
                  //                 <Text   style={{fontSize: mobileW * 2.5 / 100,
                  //                                 fontFamily: Font.FontSemiBold,
                  //                                 color: Colors.DrakPink,
                  //                                 textAlign:'center',
                  //                                 }}>{Lang_chg.Reject[config.language]}
                  //                 </Text>
                  //             </TouchableOpacity>
                  //         </TouchableOpacity>
                  //     </View>
                  // </View>
                }

                {this.state.proposal_status == 9 && (
                  <View
                    style={{
                      width: mobileW,

                      justifyContent: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 3) / 100,
                      backgroundColor: Colors.ButtonGreen,
                      paddingVertical: (mobileH * 1.5) / 100,
                    }}>
                    <Image
                      resizeMode="contain"
                      source={localimag.checkHired}
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                      }}></Image>
                    <Text
                      style={{
                        marginLeft: (mobileW * 2) / 100,
                        fontFamily: Font.FontMedium,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.whiteColor,
                      }}>
                      {Lang_chg.selecetd_txt[config.language]}
                    </Text>
                  </View>
                )}
                {this.state.proposal_status == 7 && (
                  <View
                    style={{
                      width: mobileW,

                      justifyContent: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 3) / 100,
                      backgroundColor: Colors.LightRed1,
                      paddingVertical: (mobileH * 1.5) / 100,
                    }}>
                    <Text
                      style={{
                        marginLeft: (mobileW * 2) / 100,
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.redColor,
                      }}>
                      {Lang_chg.Rejected_txt}
                    </Text>
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 1.5) / 100,
    height: (mobileH * 5.7) / 100,
  },
  justifyContentStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    alignItems: 'center',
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
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: (mobileH * 6.5) / 100,
    borderRadius: (mobileW * 7) / 100,
    borderColor: Colors.Grey2,
    borderWidth: (mobileW * 0.1) / 100,
    backgroundColor: Colors.whiteColor,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 46) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 38) / 100,
    alignItems: 'center',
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
    paddingVertical: (mobileH * 1.5) / 100,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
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
    alignSelf: 'center',
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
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
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.Grey2,
  },
  ViewText1: {
    flexDirection: 'row',
    width: (mobileW * 42) / 100,
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: 'contain',
  },
  TextInputStyle: {
    width: (mobileW * 75) / 100,
    color: Colors.Grey1,
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
    marginTop: (mobileH * 2) / 100,
  },
  ProposalView1: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2.2) / 100,
    marginTop: (mobileH * 2.5) / 100,
    alignSelf: 'center',
    borderColor: Colors.Greentxt,
    borderWidth: 0.4,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
});
