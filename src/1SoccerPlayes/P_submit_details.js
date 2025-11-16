import React, {Component} from 'react';
import {
  Text,
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  FlatList,
  Modal,
  BackHandler,
  TextInput,
  Keyboard,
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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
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

import RBSheet from 'react-native-raw-bottom-sheet';
global.date_1 = new Date();
global.callStaus = 0;
export default class P_submit_details extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      openToNegotiationModal: false,
      scheduleMeetingModal: false,
      meetingStatus: false,
      addmoreInfoModal: false,
      addmorestatus: false,
      call_status: 1,
      proposal_id: this.props.route.params.proposal_id,
      meeting_id: this.props.route.params.meeting_id,
      other_user_id: this.props.route.params.other_user_id,
      project_id: this.props.route.params.project_id,
      user_id: '',
      player_image: '',
      player_name: '',
      player_age: '',
      scheduled_date: '',
      scheduled_time: '',
      proposal_status: '',
      player_id: '',
      rescheduled_reason: '',
      selectedClosingTime: new Date(),
      row_date: new Date(),
      showDate: '',
      selectDate: '',
      row_time: new Date(),
      showTime: '',
      selectTime: '',
      founded_years: '',
      ask_more_information_modal: false,
      information_id: '',
      information_arr: '',
      //open to negotiation variables
      showEndDate: '',
      selectEndDate: '',
      showStartDate: '',
      selectStartDate: '',
      transfer_note: '',
      transfer_per: '',
      date_status: 0,
      transferOwnerArr: [],
      transferOwnerArrsend: [],
      transfer_owner: '',
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }
  componentDidMount() {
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

  getRoomDetails = async () => {
    var user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details1234', user_details);
    var user_id = user_details.user_id;
    // ----------------- Make Url For Particular API ----------------
    let url = config.baseURL + 'video_chat_start_call.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('other_user_id', this.state.other_user_id);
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

          if (video_data != 'NA') {
            room_id = video_data.room_id;
            token = video_data.token;
            video_call_id = video_data.video_call_id;
            consolepro.consolelog('room_id', room_id);
            consolepro.consolelog('token', token);
            consolepro.consolelog('other_user_id', this.state.other_user_id);
            consolepro.consolelog('video_call_id', video_call_id);

            this.props.navigation.navigate('T_VideoCall', {
              room_id: room_id,
              proposal_id: this.state.proposal_id,
              status: 'outcome',
              token: token,
              // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhY2Nlc3Nfa2V5IjoiNjMzZmE4ZTRlMDg4NjNhM2YyZjgyYmU2Iiwicm9vbV9pZCI6IjYzZWEzMjdkZmExMTBkZDM1ODk2MmQ4NCIsInVzZXJfaWQiOiI0MDciLCJyb2xlIjoiaG9zdCIsImp0aSI6IjBhYmU4MDlmLTEyMGQtNGRlNC05NGMzLWZhYWViZTQzYTk0NiIsInR5cGUiOiJhcHAiLCJ2ZXJzaW9uIjoyLCJleHAiOjE2NzYzNzkxMzN9.3aQSSNex-Nmy93ZHUQoWCGyeayWXZcO22zUPjd_GSUQ" ,
              other_user_id: this.state.other_user_id,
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
    let {proposal_id, meeting_id, other_user_id} = this.state;
    consolepro.consolelog({proposal_id, meeting_id, other_user_id});
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
    }

    let url =
      config.baseURL +
      'club_meeting_detail.php?user_id=' +
      user_id_get +
      '&proposal_id=' +
      proposal_id +
      '&other_user_id=' +
      other_user_id;

    //  url = config.baseURL + "club_meeting_detail.php?user_id=" + user_id_get+'&meeting_id='+meeting_id+'&proposal_id='+proposal_id"&other_user_id="+;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data = obj.meeting_arr;
          if (data != 'NA') {
            this.setState({
              player_image: data.player_image,
              player_id: data.player_id,
              player_name: data.player_name,
              player_age: data.player_age,
              scheduled_date: data.scheduled_date,
              scheduled_time: data.scheduled_time,
              proposal_status: data.proposal_status,
              player_nationality_image: data.player_nationality_image,
              player_nationality_name: data.player_nationality_name,
              rescheduled_reason: data.rescheduled_reason,
              founded_years: data.founded_years,
            });
          }
          if (data.rescheduled_reason != null) {
            var combined = new Date(
              data.scheduled_date_get + ' ' + data.scheduled_time_get,
            );
            consolepro.consolelog('combinedddddd', combined);
            this.setState({
              row_time: combined,
              row_date: data.scheduled_date_get,

              showDate: data.scheduled_date,
              selectDate: data.scheduled_date_get,

              showTime: data.scheduled_time,
              selectTime: data.scheduled_time_get,
            });
          }
          var data2 = obj.information_arr;
          if (data2 != 'NA') {
            this.setState({information_arr: data2});
            if (data2.transfer_owner_percentage != null) {
              let arr = [];
              let array = data2.transfer_owner_percentage.split(',');
              for (let i = 0; i < array.length; i++) {
                let element = array[i] + '%';
                consolepro.consolelog('element', element);
                arr.push(element);
                consolepro.consolelog('arr', arr);
              }
              this.setState({transfer_owner: arr.toString()});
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
    consolepro.consolelog({fulldate, fulldate1});
    if (this.state.proposal_status == 2) {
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
    } else {
      this.setState({
        showDate: fulldate,
        selectDate: fulldate1,
      });
    }

    this.DatePicker.close();
  };

  setDate = d => {
    this.setState({row_date: d});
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
      var time1 = h + ':' + m + ':' + s;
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

    consolepro.consolelog({time, time1});

    this.setState({
      showTime: time,
      selectTime: time1,
    });

    this.TimePicker.close();
  };

  setTime = d => {
    this.setState({row_time: d});
  };

  _closeTimePicker = () => {
    this.TimePicker.close();
  };
  schedule_meeting = () => {
    let {player_id, proposal_id, selectDate, selectTime, meeting_id} =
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

  ask_more_information = () => {
    // this.ask_more_by_players.close();

    this.setState({
      ask_more_information_modal: false,
    });
    let url = config.baseURL + 'club_ask_for_more_information.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', this.state.proposal_id);
    if (this.state.project_id == 0) {
      // data.append("question", '')
      data.append('type', 0);
    } else {
      // data.append("question", que.join(','))
      data.append('type', 1);
    }
    data.append('question', '');
    //1-must,0=not needed

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        //   return false
        if (obj.success == 'true') {
          this.setState({
            ask_more_information_modal: false,
          });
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

  select_reject = proposal_status => {
    let {player_id, proposal_id} = this.state;
    consolepro.consolelog({player_id, proposal_id});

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

  accept_meeting = accept_or_reschedule => {
    let {player_id, proposal_id} = this.state;
    consolepro.consolelog({player_id, proposal_id});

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

  scheduled_other_time = () => {
    let {player_id, proposal_id, reschedule_reason, project_id} = this.state;
    consolepro.consolelog({player_id, proposal_id, project_id});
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
      this.setState({user_id: result});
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
    if (transfer_note == '') {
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
    data.append('transfer_owner_note', transfer_note); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    //return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);

          this.setState({openToNegotiationModal: false});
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

      let arr = {perc: this.state.transfer_per};
      transferOwner_Arr.push(arr);
      transferOwner_Arr_send.push(this.state.transfer_per);
      consolepro.consolelog('transferOwner_Arr', transferOwner_Arr);
      this.setState({
        transferOwnerArrsend: transferOwner_Arr_send,
        transferOwnerArr: transferOwner_Arr,
        transfer_per: '',
      });
      if (transferOwner_Arr != '') {
        this.setState({transfer_per: ''});
        this.textinput.clear();
      }
      // let arr=this.state.transfer_per
      // if(transferOwnerArr ==''){
      //   arr1.push(arr)
      //   consolepro.consolelog('arr1',arr1)
      //   this.setState({transferOwnerArr:arr1,transfer_per:''})
      // }else{
      //   transferOwnerArr.push(arr)
      //   consolepro.consolelog('transferOwnerArr',transferOwnerArr)
      //   this.setState({transferOwnerArr:transferOwnerArr,transfer_per:''})
      // }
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
    this.setState({transferOwnerArr: data, transferOwnerArrsend: data1});
  };

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
        }}>
        {/* open to negotiation modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.openToNegotiationModal}
          onRequestClose={() => {
            this.setState({openToNegotiationModal: false});
          }}>
          <View style={{flex: 1, backgroundColor: Colors.theme_color}}>
            <SafeAreaView
              style={{flex: 1, backgroundColor: Colors.theme_color}}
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
                onPress={() => this.setState({openToNegotiationModal: false})}>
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
                contentContainerStyle={{paddingBottom: (mobileH * 40) / 100}}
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
                          this.setState({date_status: 1}),
                            this.DatePicker.open();
                        }}
                        style={styles.ViewText1}>
                        <View style={{width: '6%'}}>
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
                          {width: (mobileW * 42) / 100},
                        ]}></View>
                    </View>

                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                      }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          this.setState({date_status: 2}),
                            this.DatePicker.open();
                        }}
                        style={styles.ViewText1}>
                        <View style={{width: '6%'}}>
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
                          {width: (mobileW * 42) / 100},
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
                      style={{width: (mobileW * 8) / 100}}>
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
                      renderItem={({item, index}) => (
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
                        this.setState({transfer_per: txt});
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
                        this.setState({errorno: 0, activeinput: 1});
                      }}
                      onChangeText={txt => {
                        this.setState({transfer_note: txt});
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
                        start={{x: 1, y: 0}}
                        end={{x: 1, y: 1}}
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

        {/* Schedule a meeting  modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.scheduleMeetingModal}
          onRequestClose={() => {
            this.setState({scheduleMeetingModal: false});
          }}>
          <View style={{flex: 1, backgroundColor: '#00000090', opacity: 4}}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.whiteColor}}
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
                onPress={() => this.setState({scheduleMeetingModal: false})}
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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
        {/* add more info modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.addmoreInfoModal}
          onRequestClose={() => {
            this.setState({addmoreInfoModal: false});
          }}>
          <View style={{flex: 1, backgroundColor: '#00000090', opacity: 4}}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.whiteColor}}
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
                height: (mobileW * 70) / 100,
                backgroundColor: Colors.whiteColor,
                position: 'absolute',
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}>
              {/* line */}
              <TouchableOpacity
                onPress={() => this.setState({addmoreInfoModal: false})}
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: 'center',
                }}></TouchableOpacity>
              <View style={{width: (mobileW * 85) / 100, alignSelf: 'center'}}>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                  }}>
                  {Lang_chg.ContractPeriod[config.language]}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.TransferOwnerAddM[config.language]}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.Note[config.language]}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  this.setState({
                    addmorestatus: true,
                    addmoreInfoModal: false,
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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

        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.ask_more_information_modal}
          onRequestClose={() => {
            this.setState({ask_more_information_modal: false});
          }}>
          <View style={{flex: 1, backgroundColor: '#00000090', opacity: 4}}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.whiteColor}}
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
                height: (mobileW * 70) / 100,
                backgroundColor: Colors.whiteColor,
                position: 'absolute',
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}>
              {/* line */}
              <TouchableOpacity
                onPress={() =>
                  this.setState({ask_more_information_modal: false})
                }
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: 'center',
                }}></TouchableOpacity>
              <View style={{width: (mobileW * 85) / 100, alignSelf: 'center'}}>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                  }}>
                  {Lang_chg.ContractPeriod[config.language]}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.TransferOwnerAddM[config.language]}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.Note[config.language]}
                </Text>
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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

        <SafeAreaView style={{backgroundColor: Colors.Greentxt1, flex: 0}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.Greentxt1}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  <View style={{width: '8%'}}>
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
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
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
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
          {/* --------ask for more inf------ */}
          <RBSheet
            ref={ref => {
              this.ask_more_by_players = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 30) / 100}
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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
            </KeyboardAwareScrollView>
          </RBSheet>
          {/* -----reschedule meeting reason modal----- */}
          <RBSheet
            ref={ref => {
              this.rescheduleRbsheet = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 60) / 100}
            openDuration={250}
            animationType={'slide'}
            customStyles={{
              container: {
                justifyContent: 'center',
                alignItems: 'center',

                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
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
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileH * 2) / 100,
                }}>
                <View>
                  {/* ----------Notes---------- */}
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
                        height: 140,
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
                      ref={input => {
                        this.mobilefield = input;
                      }}
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      onFocus={() => {
                        this.setState({errorno: 0, activeinput: 1});
                      }}
                      onChangeText={txt => {
                        this.setState({reschedule_reason: txt});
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
                </View>
              </View>
              <TouchableOpacity
                onPress={() => {
                  this.rescheduleRbsheet.close();
                  this.scheduled_other_time();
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
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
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
            </KeyboardAwareScrollView>
          </RBSheet>
          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: 'center',
              flexDirection: 'row',
              height: (mobileH * 9) / 100,
            }}>
            <TouchableOpacity
              onPress={() => {
                (callStaus = 0), this.props.navigation.goBack();
              }}
              style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.back}></Image>
            </TouchableOpacity>
            <View style={{width: (mobileW * 70) / 100, alignSelf: 'center'}}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.whiteColor,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: 'center',
                }}>
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
            <View
              style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}></View>
          </View>
          <View
            style={{
              alignItems: 'center',
              borderTopRightRadius: (mobileW * 4) / 100,
              borderTopLeftRadius: (mobileW * 4) / 100,
              backgroundColor: Colors.whiteColor,
            }}>
            <ScrollView
              style={{}}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 20) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}>
              <View style={{width: (mobileW * 100) / 100, alignSelf: 'center'}}>
                <View
                  style={{
                    backgroundColor: Colors.whiteColor,
                    marginTop: (mobileH * 3) / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.8) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                      //marginTop: mobileH * 0.5 / 100
                    }}>
                    {'Team/Club'}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: Colors.whiteColor,
                    paddingVertical: (mobileH * 2) / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    //paddingBottom: mobileH * 2.5 / 100,
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginBottom: (mobileW * 1) / 100,
                  }}>
                  <View
                    style={{
                      width: (mobileW * 15) / 100,
                      alignSelf: 'center',
                      alignItems: 'flex-start',
                    }}>
                    <Image
                      source={
                        this.state.player_image != 'NA'
                          ? {uri: config.img_url + this.state.player_image}
                          : localimag.userplaceholder
                      }
                      style={{
                        height: (mobileW * 13) / 100,
                        width: (mobileW * 13) / 100,
                        borderRadius: (mobileW * 6) / 100,
                      }}
                    />
                  </View>
                  <View
                    style={{width: (mobileW * 55) / 100, alignSelf: 'center'}}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}>
                      {this.state.player_name}
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}>
                      {Lang_chg.foundedin[config.language]}{' '}
                      {this.state.founded_years}
                    </Text>
                  </View>

                  <View
                    style={{
                      width: (mobileW * 20) / 100,
                      flexDirection: 'row',
                      justifyContent: 'flex-end',
                    }}>
                    <View style={{width: (mobileW * 4) / 100}}>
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

                    <Text
                      style={{
                        fontSize: (mobileW * 2.7) / 100,
                        fontFamily: Font.FontSemiBold,
                        marginLeft: (mobileW * 1) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileH * 0.5) / 100,
                      }}>
                      {this.state.player_nationality_name}
                    </Text>
                  </View>
                </View>

                {this.state.scheduled_date != 'NA' && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 70) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.DarkGreen,
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.scheduled_Meeting[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 1) / 100,
                        }}>
                        {Lang_chg.meetingScheduledOn[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.6) / 100,
                          fontFamily: Font.FontBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 1) / 100,
                        }}>
                        {this.state.scheduled_date}, {this.state.scheduled_time}
                      </Text>
                    </View>
                    {this.state.proposal_status == 10 && (
                      <View
                        style={{
                          width: (mobileW * 20) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 12) / 100,
                        }}>
                        <TouchableOpacity
                          onPress={() => {
                            this.getRoomDetails();
                          }}>
                          <Image
                            style={{
                              width: (mobileW * 10) / 100,
                              height: (mobileW * 10) / 100,
                              alignSelf: 'flex-end',
                            }}
                            source={localimag.camaragreen}></Image>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                )}

                {/* meeting view */}
                {(this.state.proposal_status == 8 ||
                  this.state.proposal_status == 11) && (
                  <>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                      }}></View>
                    {this.state.proposal_status > 7 &&
                      this.state.proposal_status != 10 &&
                      this.state.proposal_status != 11 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            flexDirection: 'row',
                            marginTop: (mobileH * 3) / 100,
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
                                start={{x: 1, y: 0}}
                                end={{x: 1, y: 1}}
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
                              onPress={() => {
                                this.rescheduleRbsheet.open();
                                // this.scheduled_other_time()
                              }}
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
                {/* rejected by Player */}
                {this.state.proposal_status == 11 && (
                  <View
                    style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.DrakPink,
                        marginTop: (mobileW * 4) / 100,
                      }}>
                      {Lang_chg.rejectedByPlayer[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 1) / 100,
                      }}>
                      {Lang_chg.reason_txt[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 1) / 100,
                      }}>
                      {this.state.rescheduled_reason}
                    </Text>
                  </View>
                )}

                {/* opentonegotiate */}
                {this.state.proposal_status == 2 && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      flexDirection: 'row',
                      marginTop: (mobileW * 10) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        onPress={() =>
                          this.setState({openToNegotiationModal: true})
                        }
                        //</View>onPress={() => {
                        //this.setState({ask_more_information_modal:true})
                        //  this.props.navigation.navigate('AskMoreInformation',{
                        //   'proposal_id':this.state.proposal_id,'project_id':this.state.project_id
                        //  })

                        //}}
                        // onPress={() => {this.props.navigation.navigate
                        //   ('AskMoreInformation',{'proposal_id':this.state.proposal_id,'project_id':this.state.project_id,"information_id":0})
                        // }}

                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileW * 2.5) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 40) / 100,
                          }}
                          start={{x: 1, y: 0}}
                          end={{x: 1, y: 1}}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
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
                        width: (mobileW * 38) / 100,
                        alignSelf: 'center',
                      }}>
                      <TouchableOpacity
                        onPress={() => this.select_reject(7)}
                        style={{
                          paddingVertical: (mobileW * 2) / 100,
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 20) / 100,
                          borderColor: Colors.pitch,
                          borderWidth: 1,
                          borderRadius: (mobileW * 4) / 100,
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 2.8) / 100,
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

                {/*info submited by you */}
                {this.state.information_arr.contract_period_from_date_get !=
                  'NA' && (
                  <View
                    style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 10) / 100,
                      }}>
                      {Lang_chg.InfoSubmittedByYou[config.language]}
                    </Text>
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
                          marginTop: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.ContractPeriod[config.language]}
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
                      <View style={{width: (mobileW * 6) / 100}}>
                        <Image
                          source={localimag.CalenderIcon}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 0.3) / 100,
                          }}></Image>
                      </View>
                      <View style={{width: (mobileW * 60) / 100}}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.2) / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.lightBlck,
                            //marginTop: mobileH * 0.5 / 100 ,
                          }}>
                          {
                            this.state.information_arr
                              .contract_period_from_date_get
                          }{' '}
                          to{' '}
                          {
                            this.state.information_arr
                              .contract_period_to_date_get
                          }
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
                          marginTop: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.TransferOwner[config.language]}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 2) / 100,
                        }}>
                        {this.state.transfer_owner}
                      </Text>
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
                          fontSize: (mobileW * 3.1) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.lightBlck,
                          marginTop: (mobileH * 0.5) / 100,
                          lineHeight: (mobileW * 4.5) / 100,
                        }}>
                        {this.state.information_arr.transfer_owner_note}
                      </Text>
                    </View>

                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        marginTop: (mobileW * 3) / 100,
                      }}></View>
                  </View>
                )}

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
            </ScrollView>
          </View>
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
    shadowOffset: {width: 0, height: 0},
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
    paddingVertical: (mobileH * 1.2) / 100,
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
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
});
