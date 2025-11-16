import React, { Component } from 'react';
import {
  Text,
  RefreshControl,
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
  Linking,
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
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import { Link } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import DatePicker from 'react-native-date-picker';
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
import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';

export default class ProposalBy_TeamClub extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      openToNegotiationModal: false,
      openToNegoStatus: false,
      askMoreInfoModal: false,
      askMoreInfoStatus: false,
      sendOfferModal: false,
      offerStatus: false,
      meetingStatus: false,
      rejectModal: false,
      club_id: this.props.route.params.club_id,
      proposal_id: this.props.route.params.proposal_id,
      project_id: '',
      proposal_arr: 'NA',
      ask_more_info: 'NA',
      offer_letter_arr: 'NA',
      send_offer_note: '',
      filename: '',
      fileurl: '',
      counter_letter_arr: 'NA',
      meeting_arr: 'NA',
      reschedule_reason: '',
      information_id: '',
      fileSize: 0,
      //open to negotiation variables
      showEndDate: '',
      selectEndDate: '',
      showStartDate: '',
      selectStartDate: '',
      transfer_note: '',
      transfer_per: '',
      date_status: 0,

      row_date: new Date(),
      transfer_owner: '',
      transferOwnerArr: [],
      transferOwnerArrsend: [],
    };

    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }
  async componentDidMount() {
    let { club_id, proposal_id, project_id } = this.state;
    consolepro.consolelog({ club_id, proposal_id, project_id });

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
      },
    );
    this.getproposalbyTeam(0);
  }

  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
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
    if (this.state.date_status == 1) {
      consolepro.consolelog('date_status', this.state.date_status);
      this.setState({
        showStartDate: fulldate,
        selectStartDate: fulldate1,
      });
    } else {
      consolepro.consolelog('date_status', this.state.date_status);
      this.setState({
        showEndDate: fulldate,
        selectEndDate: fulldate1,
      });
    }

    this.DatePicker.close();
  };
  setDate = d => {
    this.setState({ row_date: d });
  };
  _closeDatePicker = () => {
    this.DatePicker.close();
  };
  getRoomDetails = async () => {
    var user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details1234', user_details);

    var user_id = user_details.user_id;
    // ----------------- Make Url For Particular API ----------------
    let url = config.baseURL + 'video_chat_start_call.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('other_user_id', this.state.club_id);
    data.append('proposal_id', this.state.proposal_id);
    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    //----------- Call Get API OR POST To Send Your Request -------------
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        if (obj.success == 'true') {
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

            this.props.navigation.navigate('T_VideoCall', {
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
  getproposalbyTeam = async page => {
    let { proposal_id, club_id } = this.state;
    consolepro.consolelog({ proposal_id, club_id });
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      'get_information_submitted_you_to_club.php?user_id=' +
      user_id_get +
      '&club_id=' +
      club_id +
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
            this.setState({ meeting_arr: data3 });
          }
          var data2 = obj.counter_letter_arr;
          if (data2 != 'NA') {
            this.setState({ counter_letter_arr: data2 });
          }
          var data1 = obj.offer_letter_arr;
          if (data1 != 'NA') {
            this.setState({ offer_letter_arr: data1 });
          }
          var data = obj.proposal_arr;
          if (data != 'NA') {
            this.setState({
              proposal_arr: data[0],
              proposal_arr1: data[0],
              project_id: data[0].project_id,
            });
          } else {
            this.setState({ proposal_arr: 'NA', proposal_arr1: 'NA' });
          }
          var data1 = obj.ask_more_information_arr;
          if (data1 != 'NA') {
            this.setState({
              information_id: obj.ask_more_information_arr.information_id,
              ask_more_info: data1,
            });
          } else {
            this.setState({ ask_more_info: 'NA' });
          }
          // var data2 = obj.recruiter_proposal_arr ;
          // if (data2 != 'NA') {
          //   this.setState({ proposal_by_recruiter: data2 ,proposal_by_recruiter1:data2})
          // } else {
          //   this.setState({ proposal_by_recruiter: 'NA',proposal_by_recruiter1:'NA' })

          // }
          var data2 = obj.proposal_arr[0];
          consolepro.consolelog('data2123', data2);
          if (data2 != 'NA') {
            if (data2.transfer_owner_percentage != null) {
              let arr = [];
              let array = data2.transfer_owner_percentage.split(',');
              for (let i = 0; i < array.length; i++) {
                let element = array[i] + '%';
                consolepro.consolelog('element', element);
                arr.push(element);
                consolepro.consolelog('arr', arr);
              }
              this.setState({ transfer_owner: arr.toString() });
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
  accept_offer_leter = () => {
    let { proposal_id } = this.state;
    consolepro.consolelog({ proposal_id });

    let url = config.baseURL + 'player_accept_offer_letter.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('accepeted_by', 1); //1 = player , 2 = club
    data.append('proposal_id', proposal_id);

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
  send_counte_offerr = () => {
    let { proposal_id, send_offer_note, filename, fileurl } = this.state;
    consolepro.consolelog({ proposal_id, send_offer_note, filename, fileurl });

    if (send_offer_note.trim().length <= 0) {
      msgProvider.toast(msgText.emptyMessage[config.language], 'center');
      return false;
    }

    if (fileurl.trim().length <= 0) {
      msgProvider.toast(msgText.emptydocument[config.language], 'center');
      return false;
    }

    let url = config.baseURL + 'counter_offer_letter_send_by_player.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', proposal_id);
    data.append('size', this.state.fileSize);
    data.append('pdf', {
      uri: fileurl,
      type: 'image/jpg', // or photo.type
      name: filename,
    });
    data.append('counter_note', send_offer_note);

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
      consolepro.consolelog('pickerResult', pickerResult);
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

  scheduled_other_time = () => {
    let { player_id, proposal_id, reschedule_reason, project_id } = this.state;
    consolepro.consolelog({ player_id, proposal_id, project_id });
    if (project_id != 0) {
      if (reschedule_reason.trim().length <= 0) {
        msgProvider.toast(msgText.emptyMessage[config.language], 'center');
        return false;
      }
    }

    let url = config.baseURL + 'player_accept_and_reschecule_meeting.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', proposal_id);
    data.append('accept_or_reschedule', 11);
    data.append('rescheduled_reason', reschedule_reason.trim());

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          if (project_id != 0) {
            this.rescheduledmodal.close();
          }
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
  accept_meeting = accept_or_reschedule => {
    let { player_id, proposal_id } = this.state;
    consolepro.consolelog({ player_id, proposal_id });

    let url = config.baseURL + 'player_accept_and_reschecule_meeting.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', proposal_id);
    data.append('accept_or_reschedule', accept_or_reschedule);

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
  send_opentonegotiate = async () => {
    let {
      transferOwnerArrsend,
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      transfer_note,
      transfer_per,
    } = this.state;
    consolepro.consolelog({
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      transfer_note,
      transfer_per,
    });

    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = '';

    if (showStartDate == '' || showEndDate == '') {
      msgProvider.toast(
        msgText.empty_contract_period[config.language],
        'center',
      );
      return false;
    }
    var date1 = new Date(this.state.selectStartDate);
    var date2 = new Date(this.state.selectEndDate);
    consolepro.consolelog('date1 ', date1.getTime());
    consolepro.consolelog('date2 ', date2.getTime());

    if (date1.getTime() > date2.getTime()) {
      consolepro.consolelog('In if');
      msgProvider.toast(
        msgText.Startdatemustlessactualproposal[config.language],
        'center',
      );
      return false;
    }
    if (transferOwnerArrsend == '') {
      msgProvider.toast(msgText.empty_transfer_per[config.language], 'center');
      return false;
    }
    if (transfer_note.trim() == '') {
      msgProvider.toast(msgText.emptynote[config.language], 'center');
      return false;
    }

    url = config.baseURL + 'player_open_to_negotiate.php';

    var data = new FormData();
    data.append('user_id', user_id_get);
    // data.append('project_id',this.state.proposal_arr.project_id )
    data.append('proposal_id', this.state.proposal_id);
    data.append('contract_period_from_date', selectStartDate);
    data.append('contract_period_to_date', selectEndDate);
    data.append('transfer_owner_percentage', transferOwnerArrsend.toString());
    data.append('transfer_owner_note', transfer_note.trim()); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);

          this.setState({ openToNegotiationModal: false });
          this.getproposalbyTeam(0);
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
  addTransferOwner = () => {
    if (this.state.transfer_per == '') {
      msgProvider.toast(msgText.emptytransferOwner[config.language], 'center');
      return false;
    } else {
      let transferOwner_Arr = this.state.transferOwnerArr;
      let transferOwner_Arr_send = this.state.transferOwnerArrsend;

      let arr = { perc: this.state.transfer_per };
      transferOwner_Arr.push(arr);
      transferOwner_Arr_send.push(this.state.transfer_per);
      consolepro.consolelog('transferOwner_Arr', transferOwner_Arr);
      this.setState({
        transferOwnerArrsend: transferOwner_Arr_send,
        transferOwnerArr: transferOwner_Arr,
        transfer_per: '',
      });
      if (transferOwner_Arr != '') {
        this.setState({ transfer_per: '' });
        this.textinput.clear();
      }
    }
  };
  removeteam = (item, index) => {
    let data = this.state.transferOwnerArr;
    let data1 = this.state.transferOwnerArrsend;
    consolepro.consolelog('data', data);
    consolepro.consolelog('data1', data1);
    data.splice(index, 1);
    data1.splice(index, 1);
    consolepro.consolelog('data', data);
    this.setState({ transferOwnerArr: data, transferOwnerArrsend: data1 });
  };

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.theme_color }}>
        {/* open to negotiation modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.openToNegotiationModal}
          onRequestClose={() => {
            this.setState({ openToNegotiationModal: false });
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
                onPress={() => this.setState({ openToNegotiationModal: false })}>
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
                contentContainerStyle={{ paddingBottom: (mobileH * 40) / 100 }}
                keyboardShouldPersistTaps="handled">
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 1) / 100,
                    borderTopLeftRadius: (mobileW * 18) / 100,
                  }}>
                  {/* ----------contract period---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    {Lang_chg.Contract_Period[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: (mobileW * 2) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                      }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.setState({ date_status: 1 }),
                            this.DatePicker.open();
                        }}
                        style={styles.ViewText1}>
                        <View style={{ width: '6%' }}>
                          <Image
                            style={styles.image}
                            source={localimag.CalenderIcon}></Image>
                        </View>
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              width: (mobileW * 36) / 100,
                              color:
                                this.state.showStartDate != ''
                                  ? Colors.black_color
                                  : Colors.GreyPlaceholder,
                            },
                          ]}>
                          {this.state.showStartDate != ''
                            ? this.state.showStartDate
                            : Lang_chg.FromDate[config.language]}
                        </Text>
                      </TouchableOpacity>
                      <View
                        style={[
                          styles.BottomLine,
                          { width: (mobileW * 42) / 100 },
                        ]}></View>
                    </View>

                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                      }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.setState({ date_status: 2 }),
                            this.DatePicker.open();
                        }}
                        style={styles.ViewText1}>
                        <View style={{ width: '6%' }}>
                          <Image
                            style={styles.image}
                            source={localimag.CalenderIcon}></Image>
                        </View>
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              width: (mobileW * 36) / 100,
                              color:
                                this.state.showEndDate != ''
                                  ? Colors.black_color
                                  : Colors.GreyPlaceholder,
                            },
                          ]}>
                          {this.state.showEndDate != ''
                            ? this.state.showEndDate
                            : Lang_chg.ToDate[config.language]}
                        </Text>
                      </TouchableOpacity>
                      <View
                        style={[
                          styles.BottomLine,
                          { width: (mobileW * 42) / 100 },
                        ]}></View>
                    </View>
                  </View>
                  {/* ----------Transfer owner---------- */}
                  <View
                    style={{
                      flexDirection: 'row',
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.lightBlck,
                      }}>
                      {Lang_chg.TransferOwner[config.language]}
                    </Text>
                    <TouchableOpacity
                      onPress={() => this.addTransferOwner()}
                      style={{ width: (mobileW * 8) / 100 }}>
                      <Image
                        style={{
                          width: (mobileW * 3.3) / 100,
                          height: (mobileW * 3.3) / 100,
                          resizeMode: 'contain',
                          marginTop: (mobileW * 1) / 100,
                          alignSelf: 'center',
                        }}
                        source={localimag.AddPhotoPlusIcon}></Image>
                    </TouchableOpacity>
                  </View>
                  {this.state.transferOwnerArr != 'NA' && (
                    <FlatList
                      data={this.state.transferOwnerArr}
                      horizontal={true}
                      renderItem={({ item, index }) => (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            marginTop: (mobileH * 2.5) / 100,
                            marginHorizontal: (mobileW * 1) / 100,
                          }}>
                          <View
                            style={{
                              backgroundColor: Colors.LightGreen,
                              paddingVertical: (mobileH * 1.2) / 100,
                              paddingHorizontal: (mobileH * 3) / 100,
                              borderRadius: (mobileW * 20) / 100,
                              //alignItems: 'center',
                              alignSelf: 'flex-start',
                            }}>
                            <Text
                              style={{
                                color: Colors.Greentxt1,
                                fontSize: (mobileW * 2.7) / 100,
                                fontFamily: Font.FontSemiBold,
                              }}>
                              {item.perc}%
                            </Text>
                            <TouchableOpacity
                              style={{
                                height: (mobileW * 3) / 100,
                                width: (mobileW * 3) / 100,
                                position: 'absolute',
                                top: (mobileH * -0.1) / 100,
                                right: (mobileW * 0) / 100,
                              }}
                              onPress={() => {
                                this.removeteam(item, index);
                              }}>
                              <Image
                                source={localimag.CancelIcon}
                                style={{
                                  height: (mobileW * 4) / 100,
                                  width: (mobileW * 4) / 100,
                                }}></Image>
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    />
                  )}
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 90) / 100,
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        paddingBottom:
                          config.device_type == 'ios' ? (mobileW * 3) / 100 : 0,
                        width: '6%',
                        marginTop: (mobileW * 4.5) / 100,
                      }}>
                      <Image
                        style={{
                          width: (mobileW * 3) / 100,
                          height: (mobileW * 3) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.percentageIcon}></Image>
                    </View>
                    <TextInput
                      style={{
                        width: (mobileW * 77) / 100,
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontMedium,
                        paddingBottom:
                          config.device_type == 'ios' ? (mobileW * 3) / 100 : 0,
                        paddingTop: (mobileW * 3.3) / 100,
                        textAlign: 'left',
                      }}
                      ref={input => {
                        this.textinput = input;
                      }}
                      onChangeText={txt => {
                        this.setState({ transfer_per: txt });
                      }}
                      maxLength={50}
                      keyboardType={'default'}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.enter_Percentage[config.language]}
                    />
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* ----------Notes---------- */}
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      borderRadius: 7,
                      flexDirection: 'row',
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    <View
                      style={{
                        width: '5%',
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
                        marginLeft: (mobileW * 1.5) / 100,
                        height: 100,
                        textAlignVertical: 'top',
                        color: Colors.black_color,
                      }}
                      multiline={true}
                      maxLength={250}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.Note[config.language]}
                      // keyboardType='default'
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
                        this.setState({ transfer_note: txt });
                      }}
                    />
                  </View>
                  {/* ----------button---------- */}
                  <View
                    style={{
                      alignItems: 'center',
                      alignSelf: 'center',
                      marginTop: (mobileH * 8) / 100,
                    }}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        this.send_opentonegotiate();
                      }}>
                      <LinearGradient
                        style={{
                          width: (mobileW * 86) / 100,
                          paddingVertical: (mobileH * 2) / 100,
                          alignSelf: 'center',
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderRadius: (mobileW * 8) / 100,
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
              </KeyboardAwareScrollView>
            </View>
          </View>
        </Modal>
        {/* reject  modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.rejectModal}
          onRequestClose={() => {
            this.setState({ rejectModal: false });
          }}>
          <View style={{ flex: 1, backgroundColor: Colors.theme_color }}>
            <SafeAreaView style={{ backgroundColor: Colors.whiteColor }} />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.theme_color}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <TouchableOpacity
              style={{
                backgroundColor: Colors.theme_color,
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
                height: (mobileW * 9) / 100,
              }}
              onPress={() => this.setState({ rejectModal: false })}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.back}></Image>
            </TouchableOpacity>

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
                  height: mobileH,
                  paddingBottom: (mobileH * 40) / 100,
                }}
                keyboardShouldPersistTaps="handled">
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 8) / 100,
                    borderTopLeftRadius: (mobileW * 18) / 100,
                    // bottom: 35,
                  }}>
                  {/* ----------Notes---------- */}

                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                    }}>
                    {Lang_chg.reasonForReject[config.language]}
                  </Text>
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      borderRadius: 7,
                      flexDirection: 'row',
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    <View
                      style={{
                        width: '5%',
                        marginTop:
                          Platform.OS == 'android'
                            ? (mobileH * 1.5) / 100
                            : (mobileH * 0.8) / 100,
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
                        marginLeft: (mobileW * 1.5) / 100,
                        height: 100,
                        textAlignVertical: 'top',
                        color: Colors.black_color,
                      }}
                      multiline={true}
                      maxLength={250}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.reason_txt[config.language]}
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
                  <View style={styles.BottomLine}></View>
                  {/* ----------button---------- */}
                  <View
                    style={{
                      alignItems: 'center',
                      alignSelf: 'center',
                      marginTop: (mobileH * 8) / 100,
                    }}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        this.setState({ rejectModal: false });
                      }}>
                      <LinearGradient
                        style={styles.LinearButton}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                        <Text style={styles.Buttontxt}>
                          {Lang_chg.submit_txt[config.language]}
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
                  {/* ----------Transfer Price---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    {Lang_chg.TransferPrice[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 90) / 100,
                      paddingBottom:
                        config.device_type == 'ios' ? (mobileH * 1.5) / 100 : 0,
                      //padding: mobileW * 0.2 / 100,
                    }}>
                    <View
                      style={{
                        width: '6%',
                        marginTop:
                          Platform.OS == 'android'
                            ? (mobileW * 5) / 100
                            : (mobileW * 3.5) / 100,
                      }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 4) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.dollar_sign}></Image>
                    </View>
                    <TextInput
                      style={{
                        width: (mobileW * 77) / 100,
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}
                      ref={input => {
                        this.textinput = input;
                      }}
                      onChangeText={txt => {
                        this.setState({ dob: txt });
                      }}
                      maxLength={100}
                      keyboardType={'default'}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={
                        Lang_chg.Enter_TransferPrice[config.language]
                      }
                    />
                  </View>
                  <View
                    style={{
                      width: '100%',
                      alignSelf: 'center',
                      borderBottomWidth: 0.8,
                      marginTop: (-mobileH * 1.5) / 100,
                      borderBottomColor: Colors.greyColor,
                    }}></View>
                  {/* ----------salary---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    {Lang_chg.Salary_How[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 90) / 100,
                      paddingBottom:
                        config.device_type == 'ios' ? (mobileH * 1.5) / 100 : 0,

                      //padding: mobileW * 0.2 / 100,
                    }}>
                    <View
                      style={{
                        width: '6%',
                        marginTop:
                          Platform.OS == 'android'
                            ? (mobileW * 5) / 100
                            : (mobileW * 3.5) / 100,
                      }}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 4) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.dollar_sign}></Image>
                    </View>
                    <TextInput
                      style={{
                        width: (mobileW * 77) / 100,
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}
                      ref={input => {
                        this.textinput = input;
                      }}
                      onChangeText={txt => {
                        this.setState({ dob: txt });
                      }}
                      maxLength={100}
                      keyboardType={'default'}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={'Enter Salary'}
                    />
                  </View>
                  <View
                    style={{
                      width: '100%',
                      alignSelf: 'center',
                      borderBottomWidth: 0.8,
                      marginTop: (-mobileH * 1.5) / 100,
                      borderBottomColor: Colors.greyColor,
                    }}></View>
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
                  <View
                    style={{
                      width: '100%',
                      alignSelf: 'center',
                      borderBottomWidth: 0.8,
                      marginTop: (-mobileH * 1.5) / 100,
                      borderBottomColor: Colors.greyColor,
                    }}></View>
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
                          askMoreInfoModal: false,
                          askMoreInfoStatus: true,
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
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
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
          {/*  */}
          <RBSheet
            ref={ref => {
              this.rescheduledmodal = ref;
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
                  {Lang_chg.Reschedule_reason[config.language]}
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
                    placeholder={Lang_chg.Reschedule_reason[config.language]}
                    keyboardType="default"
                    returnKeyLabel="done"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    onFocus={() => {
                      this.setState({ errorno: 0, activeinput: 1 });
                    }}
                    onChangeText={txt => {
                      this.setState({ reschedule_reason: txt });
                    }}
                  />
                </View>

                <View style={styles.BottomLine}></View>

                <View
                  style={{
                    alignItems: 'center',
                    alignSelf: 'center',
                    marginTop: (mobileH * 4) / 100,
                  }}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      this.scheduled_other_time();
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
                      this.send_counte_offerr();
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
            <View
              style={{
                width: (mobileW * 74) / 100,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                }}>
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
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
                flexGrow: 1,
                paddingBottom: (mobileH * 30) / 100,
              }}
              keyboardShouldPersistTaps="handled">
              <View
                style={{
                  width: (mobileW * 95) / 100,
                  flexDirection: 'row',
                  marginTop: (mobileW * 5) / 100,
                  alignSelf: 'center',
                }}>
                <View
                  style={{ width: (mobileW * 20) / 100, alignSelf: 'center' }}>
                  <Image
                    source={{
                      uri: config.img_url + this.state.proposal_arr.club_image,
                    }}
                    style={{
                      height: (mobileW * 17) / 100,
                      width: (mobileW * 17) / 100,
                    }}
                  />
                </View>
                <View
                  style={{
                    width: (mobileW * 60) / 100,
                    marginTop: (mobileW * 2) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4.3) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.lightBlck,
                    }}>
                    {this.state.proposal_arr.club_name}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.2) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.theme_color,
                      marginTop: (mobileW * 0.5) / 100,
                    }}>
                    {this.state.proposal_arr.position_name}
                  </Text>
                </View>
                <View
                  style={{
                    width: (mobileW * 20) / 100,
                    flexDirection: 'row',
                    marginTop: (mobileW * 2) / 100,
                  }}>
                  <View
                    style={{
                      width: (mobileW * 5.5) / 100,
                      marginLeft: (mobileW * 1) / 100,
                    }}>
                    <Image
                      source={{
                        uri:
                          config.img_url +
                          this.state.proposal_arr.club_nationality_image,
                      }}
                      style={{
                        height: (mobileW * 5) / 100,
                        width: (mobileW * 5) / 100,
                        marginTop: (mobileW * 0.6) / 100,
                        resizeMode: 'contain',
                      }}></Image>
                  </View>
                  <View style={{ width: (mobileW * 15) / 100 }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.2) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.lightBlck,
                        marginTop: (mobileH * 0.5) / 100,
                      }}>
                      {this.state.proposal_arr.club_nationality_name}
                    </Text>
                  </View>
                </View>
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
                  {this.state.proposal_arr.note}
                </Text>
              </View>

              {this.state.project_id == 0 ? (
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {/* open to negotiation  and reject btn */}

                  {this.state.proposal_arr.proposal_status == 0 && (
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
                          // onPress={() => this.setState({ openToNegotiationModal: true })}
                          onPress={() =>
                            this.props.navigation.navigate(
                              'PlayerOpenToNegotiate',
                              { proposal_arr: this.state.proposal_arr },
                            )
                          }
                          activeOpacity={0.7}>
                          <LinearGradient
                            style={{
                              paddingVertical: (mobileH * 1.1) / 100,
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
                              {Lang_chg.OpenToNigotiate[config.language]}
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
                          activeOpacity={1}
                          onPress={() =>
                            this.props.navigation.navigate(
                              'ProposalRejectByPlayer',
                              {
                                proposal_id: this.state.proposal_id,
                                club_id: this.state.club_id,
                              },
                            )
                          }
                          style={{
                            paddingVertical: (mobileH * 0.9) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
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
                  )}

                  {/* information submitted by you */}
                  {this.state.proposal_arr.proposal_status > 0 && (
                    <View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          marginTop: (mobileW * 3) / 100,
                          alignSelf: 'center',
                        }}></View>
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,

                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.InfoSubmittedByYou[config.language]}
                      </Text>
                      <LinearGradient
                        colors={['#E9F2DF', Colors.whiteColor]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={{
                          backgroundColor: Colors.whiteColor,
                          paddingVertical: (mobileH * 2) / 100,
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          //paddingBottom: mobileH * 2.5 / 100,
                          marginTop: (mobileW * 3) / 100,
                          borderWidth: (mobileW * 0.4) / 100,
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
                                uri:
                                  config.img_url +
                                  this.state.proposal_arr.player_image,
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
                                fontSize: (mobileW * 3.6) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                                //marginTop: mobileH * 0.5 / 100
                              }}>
                              {this.state.proposal_arr.player_name},{' '}
                              {this.state.proposal_arr.player_age}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.2) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.greentabbottom,
                                marginTop: (mobileW * 0.5) / 100,
                              }}>
                              {this.state.proposal_arr.player_position_name}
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
                                    this.state.proposal_arr
                                      .player_nationality_image,
                                }}
                                style={{
                                  height: (mobileW * 3.5) / 100,
                                  width: (mobileW * 3.5) / 100,
                                  marginTop: (mobileW * 1.3) / 100,
                                  resizeMode: 'contain',
                                }}></Image>
                            </View>
                            <View style={{ width: (mobileW * 15) / 100 }}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  marginTop: (mobileH * 0.5) / 100,
                                }}>
                                {
                                  this.state.proposal_arr
                                    .player_nationality_name
                                }
                              </Text>
                            </View>
                          </View>
                        </View>
                        {/*  */}
                      </LinearGradient>
                      {/* contract period */}
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          marginTop: (mobileW * 5) / 100,
                        }}>
                        {Lang_chg.ContractPeriod[config.language]}
                      </Text>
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
                          {this.state.project_id == 0 ? (
                            <Text
                              style={{
                                fontSize: (mobileW * 3.3) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.lightBlck,
                                marginTop: (mobileW * 0.5) / 100,
                              }}>
                              {
                                this.state.proposal_arr
                                  .contract_period_from_date_get
                              }{' '}
                              to{' '}
                              {
                                this.state.proposal_arr
                                  .contract_period_to_date_get
                              }
                            </Text>
                          ) : (
                            <Text
                              style={{
                                fontSize: (mobileW * 3.3) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.lightBlck,
                                marginTop: (mobileW * 0.5) / 100,
                              }}>
                              {this.state.proposal_arr.from_date_get} to{' '}
                              {this.state.proposal_arr.to_date_get}
                            </Text>
                          )}
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          height: 1,
                          backgroundColor: Colors.lightGray,
                          marginTop: (mobileW * 1) / 100,
                          alignSelf: 'center',
                        }}></View>
                      {/*TransferOwner */}
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.TransferOwner[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 2) / 100,
                        }}>
                        {this.state.transfer_owner}
                      </Text>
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
                            fontSize: (mobileW * 3.2) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.lightBlck,
                            marginTop: (mobileH * 0.5) / 100,
                            lineHeight: (mobileW * 4.4) / 100,
                          }}>
                          {this.state.proposal_arr.transfer_owner_note}
                        </Text>
                      </View>
                      {/* Ask more info btn */}
                      {this.state.proposal_arr.proposal_status == 2 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            flexDirection: 'row',
                            marginTop: (mobileW * 3) / 100,
                          }}>
                          <TouchableOpacity
                            style={{
                              width: (mobileW * 40) / 100,
                              marginTop: (mobileW * 1) / 100,
                            }}
                            onPress={() =>
                              // this.setState({ askMoreInfoModal: true })

                              this.props.navigation.navigate(
                                'AskMoreInformation',
                                {
                                  proposal_id: this.state.proposal_id,
                                  project_id:
                                    this.state.proposal_arr.project_id,
                                  information_id: this.state.information_id,
                                },
                              )
                            }
                            activeOpacity={0.7}>
                            <LinearGradient
                              style={{
                                paddingVertical: (mobileH * 1.5) / 100,
                                borderRadius: (mobileW * 8) / 100,
                                width: (mobileW * 38) / 100,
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
                                {Lang_chg.sendMoreInformation[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  )}
                  {/* more info submited by you*/}
                  {this.state.proposal_arr.proposal_status > 2 && (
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
                          {Lang_chg.moreInfoByYou[config.language]}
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
                          $ {this.state.ask_more_info.transfer_price}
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
                          $ {this.state.ask_more_info.salary}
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
                          {Lang_chg.Note[config.language]}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            fontSize: (mobileW * 3) / 100,
                            color: Colors.black_color,
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {this.state.ask_more_info.note}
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
                        {/* offer send by team */}
                        {this.state.proposal_arr.proposal_status > 3 && (
                          <>
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                              }}>
                              <Text
                                style={{
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 4) / 100,
                                  color: Colors.DarkGreen,
                                  marginTop: (mobileW * 5) / 100,
                                }}>
                                {Lang_chg.offerSendByTeamClub[config.language]}
                              </Text>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 5) / 100,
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
                                {this.state.offer_letter_arr.offer_letter_note}
                              </Text>
                            </View>
                            <TouchableOpacity
                              activeOpacity={0.9}
                              onPress={() => {
                                Linking.openURL(
                                  config.pdf_url +
                                  this.state.offer_letter_arr.letter_pdf,
                                );
                              }}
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
                      </View>
                    </View>
                  )}
                  {/* Accept and send counter offer btn */}
                  {this.state.proposal_arr.proposal_status == 4 && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        marginTop: (mobileW * 3) / 100,
                      }}>
                      {/* Accept btn */}
                      <View
                        style={{
                          width: (mobileW * 25) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          onPress={() => {
                            this.accept_offer_leter();
                          }}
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
                            colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.whiteColor,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.Accept[config.language]}
                            </Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </View>
                      {/* send counter offer btn */}
                      <View
                        style={{
                          width: (mobileW * 40) / 100,
                          alignSelf: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 40) / 100,
                            marginTop: (mobileW * 1) / 100,
                            paddingVertical: (mobileH * 1.1) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            borderColor: Colors.lightGreen1,
                            borderWidth: 1,
                          }}
                          onPress={() =>
                            // this.setState({ sendOfferModal: true })
                            this.RBSheet.open()
                          }
                          activeOpacity={0.7}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.ButtonYellow,
                              textAlign: 'center',
                            }}>
                            {Lang_chg.sendCounter_offer[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                  {/* offer submitted by you */}
                  {this.state.proposal_arr.proposal_status > 4 &&
                    this.state.counter_letter_arr != 'NA' && (
                      <View>
                        {/* line */}
                        <View
                          style={{
                            width: (mobileW * 100) / 100,
                            height: (mobileW * 0.5) / 100,
                            backgroundColor: Colors.lightGray,
                            marginTop: (mobileW * 6) / 100,
                            alignSelf: 'center',
                          }}></View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                          }}>
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 3.5) / 100,
                                color: Colors.black_color,
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              {Lang_chg.offerSubmittedByYou[config.language]}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                color: Colors.lightBlck,
                                marginTop: (mobileW * 5) / 100,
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
                              {
                                this.state.counter_letter_arr
                                  .counter_letter_note
                              }
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() =>
                              Linking.openURL(
                                this.state.counter_letter_arr
                                  .counter_letter_pdf,
                              )
                            }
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
                        </View>
                      </View>
                    )}
                  {/* meeting view */}
                  {this.state.proposal_arr.proposal_status > 7 && (
                    <>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.5) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.DarkGreen,
                            marginTop: (mobileW * 8) / 100,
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
                          {this.state.proposal_arr.proposal_status == 10 && (
                            <TouchableOpacity
                              onPress={() => this.getRoomDetails()}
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
                          )}
                        </View>
                      </View>
                      {this.state.proposal_arr.proposal_status > 7 &&
                        this.state.proposal_arr.proposal_status != 10 &&
                        this.state.proposal_arr.proposal_status != 11 &&
                        this.state.proposal_arr.proposal_status != 12 &&
                        this.state.proposal_arr.proposal_status != 9 && (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              flexDirection: 'row',
                              marginTop: (mobileW * 3) / 100,
                            }}>
                            {/* Accept btn */}
                            <View
                              style={{
                                width: (mobileW * 21) / 100,
                                alignSelf: 'center',
                              }}>
                              <TouchableOpacity
                                style={{
                                  width: (mobileW * 30) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}
                                onPress={() => this.accept_meeting(10)}
                                activeOpacity={0.7}>
                                <LinearGradient
                                  style={{
                                    paddingVertical: (mobileH * 1) / 100,
                                    borderRadius: (mobileW * 8) / 100,
                                    width: (mobileW * 20) / 100,
                                  }}
                                  start={{ x: 1, y: 0 }}
                                  end={{ x: 1, y: 1 }}
                                  colors={[
                                    Colors.ButtonGreen,
                                    Colors.ButtonYellow,
                                  ]}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.5) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.whiteColor,
                                      textAlign: 'center',
                                    }}>
                                    {Lang_chg.Accept[config.language]}
                                  </Text>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                            {/* send counter offer btn */}
                            <View
                              style={{
                                width: (mobileW * 40) / 100,
                                alignSelf: 'center',
                              }}>
                              <TouchableOpacity
                                onPress={() => this.scheduled_other_time()}
                                activeOpacity={0.7}
                                style={{
                                  width: (mobileW * 33) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                  paddingVertical: (mobileH * 0.9) / 100,
                                  borderRadius: (mobileW * 8) / 100,
                                  borderColor: Colors.lightGreen1,
                                  borderWidth: 1,
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.ButtonYellow,
                                    textAlign: 'center',
                                  }}>
                                  {Lang_chg.scheduledOtherTime[config.language]}
                                </Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        )}
                    </>
                  )}
                  {this.state.proposal_arr.proposal_status == 9 && (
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
                          fontFamily: Font.FontMedium,
                          fontSize: (mobileW * 3.5) / 100,
                          color: Colors.whiteColor,
                        }}>
                        {Lang_chg.selecetd_txt}
                      </Text>
                    </View>
                  )}
                  {this.state.proposal_arr.proposal_status == 7 && (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,

                        justifyContent: 'center',
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginTop: (mobileH * 3) / 100,
                        backgroundColor: Colors.ButtonGreen,
                        paddingVertical: (mobileH * 1.5) / 100,
                      }}>
                      <Text
                        style={{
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
                <View
                  style={{ width: (mobileW * 100) / 100, alignSelf: 'center' }}>
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.DarkGreen,
                        marginTop: (mobileW * 8) / 100,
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
                      {this.state.proposal_arr.proposal_status == 10 && (
                        <TouchableOpacity
                          onPress={() => this.getRoomDetails()}
                          // onPress={() => this.props.navigation.navigate('VideoCall')}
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
                      )}
                    </View>

                    {/* { this.state.proposal_arr.proposal_status==2 &&
                                        <View style={{
                                            width: mobileW * 90 / 100,
                                            alignSelf: 'center',
                                            flexDirection: 'row',
                                            marginTop: mobileW * 3 / 100,
                                        }}>
                                            <TouchableOpacity style={{
                                                width: mobileW * 40 / 100,
                                                marginTop: mobileW * 1 / 100,
                                            }}
                                                onPress={() => 
                                                    // this.setState({ askMoreInfoModal: true })
                                                
                                                    this.props.navigation.navigate('AskMoreInformation',{'proposal_id':this.state.proposal_id,'project_id':this.state.proposal_arr.project_id,"information_id":this.state.information_id})
                                                
                                                }
                                                activeOpacity={0.7}>
                                                <LinearGradient
                                                    style={{
                                                        paddingVertical: mobileH * 1.5 / 100,
                                                        borderRadius: mobileW * 8 / 100,
                                                        width: mobileW * 38 / 100,
                                                    }}
                                                    start={{ x: 1, y: 0 }}
                                                    end={{ x: 1, y: 1 }}
                                                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                                                >
                                                    <Text style={{
                                                        fontSize: mobileW * 2.8 / 100,
                                                        fontFamily: Font.FontSemiBold,
                                                        color: Colors.whiteColor,
                                                        textAlign: 'center',
                                                    }}>{Lang_chg.AskMoreInformation[config.language]}</Text>
                                                </LinearGradient>
                                            </TouchableOpacity>
                                        </View>} */}
                    {/* information submitted by you */}
                    {this.state.proposal_arr.proposal_status > 0 &&
                      this.state.proposal_arr.proposal_status != 8 &&
                      this.state.proposal_arr.proposal_status != 11 &&
                      this.state.proposal_arr.proposal_status != 10 &&
                      this.state.proposal_arr.proposal_status != 12 &&
                      this.state.proposal_arr.proposal_status != 2 && (
                        <View>
                          {/* line */}
                          <View
                            style={{
                              width: (mobileW * 100) / 100,
                              height: (mobileW * 0.5) / 100,
                              backgroundColor: Colors.lightGray,
                              marginTop: (mobileW * 3) / 100,
                              alignSelf: 'center',
                            }}></View>
                          <Text
                            style={{
                              fontSize: (mobileW * 4) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,

                              marginTop: (mobileW * 4) / 100,
                            }}>
                            {Lang_chg.InfoSubmittedByYou[config.language]}
                          </Text>
                          {/* contract period */}
                          <Text
                            style={{
                              fontSize: (mobileW * 3.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,
                              marginTop: (mobileW * 5) / 100,
                            }}>
                            {Lang_chg.ContractPeriod[config.language]}
                          </Text>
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
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 0.5) / 100,
                                }}>
                                {
                                  this.state.proposal_arr
                                    .contract_period_from_date_get
                                }{' '}
                                to{' '}
                                {
                                  this.state.proposal_arr
                                    .contract_period_to_date_get
                                }
                              </Text>
                            </View>
                          </View>
                          {/* line */}
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              height: 1,
                              backgroundColor: Colors.lightGray,
                              marginTop: (mobileW * 1) / 100,
                              alignSelf: 'center',
                            }}></View>
                          {/*TransferOwner */}
                          <Text
                            style={{
                              fontSize: (mobileW * 3.5) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,
                              marginTop: (mobileW * 4) / 100,
                            }}>
                            {Lang_chg.TransferOwner[config.language]}
                          </Text>
                          <Text
                            style={{
                              fontSize: (mobileW * 3.2) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.lightBlck,
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            {this.state.transfer_owner}
                          </Text>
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
                                fontSize: (mobileW * 3.2) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.lightBlck,
                                marginTop: (mobileH * 0.5) / 100,
                                lineHeight: (mobileW * 4.4) / 100,
                              }}>
                              {this.state.proposal_arr.transfer_owner_note}
                            </Text>
                          </View>
                          {/* Ask more info btn */}
                          {this.state.proposal_arr.proposal_status == 2 && (
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 3) / 100,
                              }}>
                              <TouchableOpacity
                                style={{
                                  width: (mobileW * 40) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}
                                onPress={() =>
                                  // this.setState({ askMoreInfoModal: true })

                                  this.props.navigation.navigate(
                                    'AskMoreInformation',
                                    {
                                      proposal_id: this.state.proposal_id,
                                      project_id:
                                        this.state.proposal_arr.project_id,
                                      information_id: this.state.information_id,
                                    },
                                  )
                                }
                                activeOpacity={0.7}>
                                <LinearGradient
                                  style={{
                                    paddingVertical: (mobileH * 1.5) / 100,
                                    borderRadius: (mobileW * 8) / 100,
                                    width: (mobileW * 38) / 100,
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
                                    {
                                      Lang_chg.AskMoreInformation[
                                      config.language
                                      ]
                                    }
                                  </Text>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          )}
                        </View>
                      )}

                    {this.state.ask_more_info != 'NA' && (
                      <>
                        {this.state.proposal_arr.proposal_status > 2 &&
                          this.state.proposal_arr.proposal_status != 9 && (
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
                                  {Lang_chg.moreInfoByYou[config.language]}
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
                                  $ {this.state.ask_more_info.transfer_price}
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
                                  $ {this.state.ask_more_info.salary}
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
                                  {Lang_chg.Note[config.language]}
                                </Text>
                                <Text
                                  style={{
                                    fontFamily: Font.FontMedium,
                                    fontSize: (mobileW * 3) / 100,
                                    color: Colors.black_color,
                                    marginTop: (mobileW * 2) / 100,
                                  }}>
                                  {this.state.ask_more_info.note}
                                </Text>
                              </View>
                              {/* offer view */}
                              {/*  
                                    <View>
                                        <View style={{
                                            width: mobileW * 100 / 100,
                                            height: mobileW * 0.5 / 100,
                                            backgroundColor: Colors.lightGray,
                                            marginTop: mobileW * 4 / 100,
                                            alignSelf: 'center'
                                        }}>
                                        </View>
                                    
                                        {this.state.proposal_arr.proposal_status >3 &&
                                        <>
                                        <View style={{ width: mobileW * 90 / 100, alignSelf: 'center' }}>
                                            <Text style={{
                                                fontFamily: Font.FontBold,
                                                fontSize: mobileW * 4 / 100,
                                                color: Colors.DarkGreen,
                                                marginTop: mobileW * 5 / 100,
                                            }}
                                            >{Lang_chg.offerSendByTeamClub[config.language]}
                                            </Text>
                                            <Text style={{
                                                fontFamily: Font.FontSemiBold,
                                                fontSize: mobileW * 3.5 / 100,
                                                color: Colors.lightBlck,
                                                marginTop: mobileW * 5 / 100,
                                            }}
                                            >{Lang_chg.Note[config.language]}
                                            </Text>
                                            <Text style={{
                                                fontFamily: Font.FontMedium,
                                                fontSize: mobileW * 3 / 100,
                                                color: Colors.black_color,
                                                marginTop: mobileW * 2 / 100,
                                            }}
                                            >{this.state.offer_letter_arr.offer_letter_note}
                                            </Text>
                                        </View> 
                                        
                                        <TouchableOpacity 
                                        activeOpacity={0.9}
                                        onPress={()=>{Linking.openURL(config.pdf_url+ this.state.offer_letter_arr.letter_pdf)}}
                                        style={{
                                            width: mobileW * 90 / 100,
                                            alignSelf: 'center',
                                            borderColor: Colors.greyColor,
                                            borderWidth: 1,
                                            borderRadius: mobileW * 1 / 100,
                                            flexDirection: 'row',
                                            paddingVertical: mobileW * 2 / 100,
                                            marginTop: mobileW * 3 / 100,
                                        }}>
                                            <View style={{
                                                width: mobileW * 15 / 100,
                                                alignSelf: 'center',
                                            }}>
                                                <Image source={localimag.pdfIcon}
                                                    style={{
                                                        height: mobileW * 8 / 100,
                                                        width: mobileW * 8 / 100,
                                                        alignSelf: 'center'
                                                    }}>
                                                </Image>
                                            </View>
                                            <View style={{
                                                width: mobileW * 70 / 100,
                                                alignSelf: 'center',
                                            }}>
                                                <Text style={{
                                                    fontFamily: Font.FontSemiBold,
                                                    fontSize: mobileW * 3 / 100,
                                                    color: Colors.lightBlck,

                                                }}
                                                >{this.state.offer_letter_arr.letter_pdf}
                                                </Text>
                                                <Text style={{
                                                    fontFamily: Font.FontSemiBold,
                                                    fontSize: mobileW * 2.4 / 100,
                                                    color: Colors.greyColor,
                                                }}
                                                >{this.state.fileSize}
                                                </Text>
                                            </View>
                                        
                                        </TouchableOpacity> 
                                        </>
                                                        }
                                    </View>
*/}
                            </View>
                          )}
                      </>
                    )}
                  </View>
                  {this.state.proposal_arr.proposal_status > 7 &&
                    this.state.proposal_arr.proposal_status != 10 &&
                    this.state.proposal_arr.proposal_status != 11 &&
                    this.state.proposal_arr.proposal_status != 9 &&
                    this.state.proposal_arr.proposal_status != 7 &&
                    this.state.proposal_arr.proposal_status != 12 && (
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          flexDirection: 'row',
                          marginTop: (mobileW * 3) / 100,
                        }}>
                        {/* Accept btn */}
                        <View
                          style={{
                            width: (mobileW * 21) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            style={{
                              width: (mobileW * 30) / 100,
                              marginTop: (mobileW * 1) / 100,
                            }}
                            onPress={() => this.accept_meeting(10)}
                            activeOpacity={0.7}>
                            <LinearGradient
                              style={{
                                paddingVertical: (mobileH * 1) / 100,
                                borderRadius: (mobileW * 8) / 100,
                                width: (mobileW * 20) / 100,
                              }}
                              start={{ x: 1, y: 0 }}
                              end={{ x: 1, y: 1 }}
                              colors={[
                                Colors.ButtonGreen,
                                Colors.ButtonYellow,
                              ]}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.whiteColor,
                                  textAlign: 'center',
                                }}>
                                {Lang_chg.Accept[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </View>
                        {/* send counter offer btn */}
                        <View
                          style={{
                            width: (mobileW * 40) / 100,
                            alignSelf: 'center',
                          }}>
                          <TouchableOpacity
                            //  onPress={()=>this.scheduled_other_time()}
                            onPress={() => this.rescheduledmodal.open()}
                            activeOpacity={0.7}
                            style={{
                              width: (mobileW * 33) / 100,
                              marginTop: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 0.9) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              borderColor: Colors.lightGreen1,
                              borderWidth: 1,
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.ButtonYellow,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.scheduledOtherTime[config.language]}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  {this.state.proposal_arr.proposal_status == 2 && (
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
                            this.setState({ openToNegotiationModal: true })
                          }
                          //onPress={() => this.props.navigation.navigate('PlayerOpenToNegotiate',{'proposal_arr':this.state.proposal_arr})}
                          activeOpacity={0.7}>
                          <LinearGradient
                            style={{
                              paddingVertical: (mobileH * 1.1) / 100,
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
                              {Lang_chg.OpenToNigotiate[config.language]}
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
                          activeOpacity={1}
                          onPress={() =>
                            this.props.navigation.navigate(
                              'ProposalRejectByPlayer',
                              {
                                proposal_id: this.state.proposal_id,
                                club_id: this.state.club_id,
                              },
                            )
                          }
                          style={{
                            paddingVertical: (mobileH * 0.9) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 18) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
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
                  )}
                  {this.state.proposal_arr.proposal_status == 7 && (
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
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3.5) / 100,
                          color: Colors.redColor,
                        }}>
                        {Lang_chg.Rejected_txt}
                      </Text>
                    </View>
                  )}
                  {this.state.proposal_arr.proposal_status == 9 && (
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
                </View>
              )}
            </KeyboardAwareScrollView>
          </View>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    //padding: mobileW * 0.2 / 100,
  },
  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.black_color,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  BottomLine: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },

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
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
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
});
