import React, {Component} from 'react';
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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import {Link} from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
export default class Proposal_By_Me extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      askMoreInfoModal: false,
      askMoreInfoStatus: false,
      meetingStatus: false,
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
      proposal_arr: 'NA',
      meeting_arr: 'NA',
      project_id: '',
      question_arr: 'NA',
      txt_padding: 0,
      information_id: '',
      note: '',
      transfer_price: '',
      salary: '',
      show_status: false,
      moreInfoDetails: 'NA',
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
        //  this.get_question_asked_by_club(1);
      },
    );
    this.getproposalbyTeam(0);
    //  this.get_question_asked_by_club(0);
  }
  // video call function
  getRoomDetails = async () => {
    var user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details1234', user_details);

    var user_id = user_details.user_id;
    var user_name = user_details.name;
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

          if (video_data != 'NA') {
            room_id = video_data.room_id;
            token = video_data.token;
            video_call_id = video_data.video_call_id;
            consolepro.consolelog('room_id', room_id);
            consolepro.consolelog('token', token);
            consolepro.consolelog('other_user_id', this.state.club_id);
            consolepro.consolelog('video_call_id', video_call_id);

            // this.props.navigation.navigate('T_VideoCall', {
            //   room_id: room_id,
            //   proposal_id: this.state.proposal_id,
            //   status: 'outcome',
            //   token: token,
            //   // token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhY2Nlc3Nfa2V5IjoiNjMzZmE4ZTRlMDg4NjNhM2YyZjgyYmU2Iiwicm9vbV9pZCI6IjYzZWEzMjdkZmExMTBkZDM1ODk2MmQ4NCIsInVzZXJfaWQiOiI0MDciLCJyb2xlIjoiaG9zdCIsImp0aSI6IjBhYmU4MDlmLTEyMGQtNGRlNC05NGMzLWZhYWViZTQzYTk0NiIsInR5cGUiOiJhcHAiLCJ2ZXJzaW9uIjoyLCJleHAiOjE2NzYzNzkxMzN9.3aQSSNex-Nmy93ZHUQoWCGyeayWXZcO22zUPjd_GSUQ" ,
            //   other_user_id: this.state.club_id,
            //   video_call_id: video_call_id,
            // });

            this.props.navigation.navigate('VideoCall', {
              userId: user_id,
              callID: room_id,
              OtherUserId: this.state.club_id,
              status: 'user',
              video_call_id: video_call_id,
              user_name: user_name,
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

  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  //end
  getproposalbyTeam = async page => {
    let {proposal_id, club_id} = this.state;
    consolepro.consolelog({proposal_id, club_id});
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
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
          this.setState({refresh: false, show_status: true});

          var data3 = obj.meeting_arr;
          if (data3 != 'NA') {
            this.setState({meeting_arr: data3});
          }

          var data = obj.proposal_arr;
          if (data != 'NA') {
            this.setState({
              proposal_arr: data[0],
              proposal_arr1: data[0],
              project_id: data[0].project_id,
            });
          } else {
            this.setState({proposal_arr: 'NA', proposal_arr1: 'NA'});
          }
          var data2 = obj.question_arr;
          if (data2 != 'NA') {
            this.setState({question_arr: data2});
          }

          var data1 = obj.ask_more_information_arr;
          if (data1 != 'NA') {
            this.setState({
              information_id: obj.ask_more_information_arr.information_id,
              moreInfoDetails: data1,
            });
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
  get_question_asked_by_club = async page => {
    let {proposal_id, club_id} = this.state;
    consolepro.consolelog({proposal_id, club_id});
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
    }
    let url =
      config.baseURL +
      'player_get_question_asked_by_club.php?user_id=' +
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
          this.setState({refresh: false});
          var data = obj.question_arr;
          if (data != 'NA') {
            this.setState({question_arr: data});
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
  scheduled_other_time = () => {
    let {player_id, proposal_id} = this.state;
    consolepro.consolelog({player_id, proposal_id});

    let url = config.baseURL + 'player_accept_and_reschecule_meeting.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', proposal_id);
    data.append('accept_or_reschedule', 11);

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

  setanswer = (txt, index) => {
    let data = this.state.question_arr;
    consolepro.consolelog({txt, index, data});
    data[index].answers = txt;

    this.setState({question_arr: data});
    consolepro.consolelog('data', data);
  };

  send_answer = async () => {
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
    }
    if (this.state.project_id == 0) {
      if (this.state.transfer_price == '') {
        msgProvider.toast(
          msgText.emptytransferprice[config.language],
          'center',
        );
        return false;
      }
      if (this.state.salary == '') {
        msgProvider.toast(msgText.emptytysalary[config.language], 'center');
        return false;
      }
    }
    let data1 = this.state.question_arr;
    consolepro.consolelog('question_arr', data1);
    let ans = [];
    let information_ids = [];
    let count = 0;

    for (let i = 0; i < data1.length; i++) {
      ans.push(data1[i].answers);

      if (data1[i].answers == null) {
        count = 1;
      } else {
        information_ids.push(data1[i].information_id);
      }
    }
    if (count == 1) {
      msgProvider.toast(msgText.emptyanswer[config.language], 'center');
      return false;
    }
    if (this.state.project_id == 0) {
      if (this.state.note == '') {
        msgProvider.toast(msgText.emptytynote[config.language], 'center');
        return false;
      }
    }
    let url = config.baseURL + 'ask_for_more_information.php';

    var data = new FormData();
    this.RBSheet.close();
    data.append('user_id', user_id_get);
    data.append('proposal_id', this.state.proposal_id);

    data.append('note', this.state.note);
    data.append('transfer_price', this.state.transfer_price);
    data.append('salary', this.state.salary);
    if (this.state.proposal_arr.project_id == 0) {
      data.append('type', 0);
    } else {
      data.append('type', 1);
    }
    data.append('information_id', information_ids.join(','));
    data.append('answers', ans.join(','));

    //1-must,0=not needed

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    //   return false
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        //    return false
        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
          //  this.get_question_asked_by_club(1);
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
  render() {
    return this.state.show_status == true ? (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.theme_color,
        }}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <RBSheet
            ref={ref => {
              this.RBSheet = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={false}
            dragFromTopOnly={false}
            height={(mobileH * 100) / 100}
            openDuration={250}
            animationType={'slide'}
            customStyles={{
              container: {
                justifyContent: 'center',
                alignItems: 'center',
                //   borderRadius:mobileW*4/100
              },
              draggableIcon: {
                //   backgroundColor: "#000",width:mobileW*18/100,height:mobileH*0.5/100
              },
            }}>
            <View style={{flex: 1}}>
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
                  onPress={() => this.RBSheet.close()}>
                  <Image
                    resizeMode="contain"
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                    }}
                    source={localimag.back}></Image>
                </TouchableOpacity>
              </View>
              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  flexGrow: 1,
                  width: mobileW,
                  // backgroundColor:'red',
                  paddingBottom:
                    this.state.txt_padding == 0
                      ? (mobileH * 20) / 100
                      : this.state.txt_padding,
                }}
                // keyboardShouldPersistTaps='always'
              >
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 1) / 100,
                    borderTopLeftRadius: (mobileW * 18) / 100,
                    // bottom: 35,
                  }}>
                  {/* --------project id==0---------      */}
                  {this.state.project_id == 0 && (
                    <View>
                      {/* --------transfer price----------- */}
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
                          width: (mobileW * 90) / 100,
                          borderRadius: 7,
                          flexDirection: 'row',
                          marginTop: (mobileH * 2) / 100,
                        }}>
                        <View
                          style={{
                            width: '6%',
                            marginTop:
                              Platform.OS == 'ios'
                                ? Font.NoteIosMarginTop
                                : (mobileH * 1.7) / 100,
                          }}>
                          <Image
                            style={{
                              width: (mobileW * 3.5) / 100,
                              height: (mobileW * 3.5) / 100,
                              resizeMode: 'contain',
                            }}
                            source={localimag.dollar_sign}></Image>
                        </View>
                        <TextInput
                          style={{
                            width: (mobileW * 80) / 100,
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontMedium,
                            marginLeft: (mobileW * 2) / 100,
                            height: (mobileH * 5) / 100,
                            textAlignVertical: 'top',
                            color: Colors.black_color,
                          }}
                          multiline={true}
                          maxLength={250}
                          placeholderTextColor={Colors.GreyPlaceholder}
                          placeholder={
                            Lang_chg.Enter_TransferPrice[config.language]
                          }
                          keyboardType="default"
                          returnKeyLabel="done"
                          returnKeyType="done"
                          ref={input => {
                            this.mobilefield = input;
                          }}
                          onSubmitEditing={() => {
                            Keyboard.dismiss();
                          }}
                          // onBlur={()=>{this.setState({txt_padding:0 })}}
                          // onFocus={() => { this.setState({ txt_padding:mobileH*50/100 }) }}

                          onChangeText={txt => {
                            this.setState({transfer_price: txt});
                          }}
                        />
                      </View>
                      <View style={[styles.BottomLine, {}]}></View>

                      {/* ----------------------salary------------ */}
                      <Text
                        style={{
                          fontSize: (mobileW * 3.4) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 6) / 100,
                        }}>
                        {Lang_chg.enter_salary_txt[config.language]}
                      </Text>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          borderRadius: 7,
                          flexDirection: 'row',
                          marginTop: (mobileH * 2) / 100,
                        }}>
                        <View
                          style={{
                            width: '6%',
                            marginTop:
                              Platform.OS == 'ios'
                                ? Font.NoteIosMarginTop
                                : (mobileH * 1.7) / 100,
                          }}>
                          <Image
                            style={{
                              width: (mobileW * 3.5) / 100,
                              height: (mobileW * 3.5) / 100,
                              resizeMode: 'contain',
                            }}
                            source={localimag.dollar_sign}></Image>
                        </View>
                        <TextInput
                          style={{
                            width: (mobileW * 80) / 100,
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontMedium,
                            marginLeft: (mobileW * 2) / 100,
                            height: (mobileH * 5) / 100,
                            textAlignVertical: 'top',
                            color: Colors.black_color,
                          }}
                          multiline={true}
                          maxLength={250}
                          placeholderTextColor={Colors.GreyPlaceholder}
                          placeholder={
                            Lang_chg.enter_salary_txt[config.language]
                          }
                          keyboardType="default"
                          returnKeyLabel="done"
                          returnKeyType="done"
                          ref={input => {
                            this.mobilefield = input;
                          }}
                          onSubmitEditing={() => {
                            Keyboard.dismiss();
                          }}
                          // onBlur={()=>{this.setState({txt_padding:0 })}}
                          // onFocus={() => { this.setState({ txt_padding:mobileH*50/100 }) }}

                          onChangeText={txt => {
                            this.setState({salary: txt});
                          }}
                        />
                      </View>
                      <View style={[styles.BottomLine, {}]}></View>
                    </View>
                  )}

                  {/* ----------Question---------- */}
                  {this.state.question_arr != 'NA' && (
                    <View>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.4) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileW * 6) / 100,
                        }}>
                        {Lang_chg.que[config.language]}
                      </Text>

                      {this.state.question_arr != 'NA' && (
                        <FlatList
                          data={this.state.question_arr}
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={{
                            paddingRight: (mobileW * 4) / 100,
                          }}
                          renderItem={({item, index}) => (
                            <View>
                              <View
                                style={{
                                  width: (mobileW * 90) / 100,
                                  justifyContent: 'space-between',
                                  flexDirection: 'row',
                                  marginTop: (mobileH * 2) / 100,
                                }}>
                                <Text
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: (mobileW * 3.4) / 100,
                                    color: Colors.lightBlck,
                                  }}>
                                  {item.questions}
                                </Text>
                                <TouchableOpacity
                                  activeOpacity={1}
                                  onPress={() => {
                                    var arr = this.state.question_arr;
                                    arr[index].status = !arr[index].status;
                                    this.setState({
                                      question_arr: arr,
                                    });
                                  }}
                                  style={{
                                    width: (mobileW * 3.5) / 100,
                                    height: (mobileW * 3.5) / 100,
                                  }}>
                                  <Image
                                    style={{
                                      width: (mobileW * 3.5) / 100,
                                      height: (mobileW * 3.5) / 100,
                                      resizeMode: 'contain',
                                    }}
                                    source={
                                      item.status == true
                                        ? localimag.upArrow
                                        : localimag.DownArrow
                                    }></Image>
                                </TouchableOpacity>
                              </View>

                              {item.status == true && (
                                <View
                                  style={{
                                    width: (mobileW * 90) / 100,
                                    borderRadius: 7,
                                    flexDirection: 'row',
                                    marginTop: (mobileH * 2) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: '6%',
                                      marginTop:
                                        Platform.OS == 'ios'
                                          ? Font.NoteIosMarginTop
                                          : (mobileH * 1.7) / 100,
                                    }}>
                                    <Image
                                      style={{
                                        width: (mobileW * 3.5) / 100,
                                        height: (mobileW * 3.5) / 100,
                                        resizeMode: 'contain',
                                      }}
                                      source={localimag.answerIcon}></Image>
                                  </View>
                                  <TextInput
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      fontSize: (mobileW * 3.3) / 100,
                                      fontFamily: Font.FontMedium,
                                      marginLeft: (mobileW * 2) / 100,
                                      height: 100,
                                      textAlignVertical: 'top',
                                      color: Colors.black_color,
                                    }}
                                    multiline={true}
                                    maxLength={250}
                                    placeholderTextColor={
                                      Colors.GreyPlaceholder
                                    }
                                    placeholder={
                                      Lang_chg.Enter_Answers[config.language]
                                    }
                                    keyboardType="default"
                                    returnKeyLabel="done"
                                    returnKeyType="done"
                                    ref={input => {
                                      this.mobilefield = input;
                                    }}
                                    onSubmitEditing={() => {
                                      Keyboard.dismiss();
                                    }}
                                    onBlur={() => {
                                      this.setState({txt_padding: 0});
                                    }}
                                    onFocus={() => {
                                      this.setState({
                                        txt_padding: (mobileH * 50) / 100,
                                      });
                                    }}
                                    onChangeText={txt => {
                                      this.setanswer(txt, index);
                                    }}
                                  />
                                </View>
                              )}
                              <View
                                style={[
                                  styles.BottomLine,
                                  {marginTop: (mobileH * 2) / 100},
                                ]}></View>
                            </View>
                          )}
                        />
                      )}
                    </View>
                  )}
                  {this.state.project_id == 0 && (
                    <View>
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
                          marginTop: (mobileH * 1.5) / 100,
                        }}>
                        {/* <View style={{ width: '6%', marginTop:Platform.OS=='ios'?Font.NoteIosMarginTop: mobileH * 1.7/ 100 }}>
                                <Image style={{width: mobileW * 3.5 / 100, height: mobileW * 3.5 / 100, resizeMode: 'contain',}}
                                    source={localimag.dollar_sign}>
                                </Image>
                                </View> */}
                        <TextInput
                          style={{
                            width: (mobileW * 80) / 100,
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontMedium,
                            // marginLeft: mobileW * 2 / 100,
                            height: 100,
                            textAlignVertical: 'top',
                            color: Colors.black_color,
                          }}
                          multiline={true}
                          maxLength={250}
                          placeholderTextColor={Colors.GreyPlaceholder}
                          placeholder={Lang_chg.addMoreInfoN[config.language]}
                          keyboardType="default"
                          returnKeyLabel="done"
                          returnKeyType="done"
                          ref={input => {
                            this.mobilefield = input;
                          }}
                          onSubmitEditing={() => {
                            Keyboard.dismiss();
                          }}
                          onBlur={() => {
                            this.setState({txt_padding: 0});
                          }}
                          onFocus={() => {
                            this.setState({
                              txt_padding: (mobileH * 50) / 100,
                            });
                          }}
                          onChangeText={txt => {
                            this.setState({note: txt});
                          }}
                        />
                      </View>
                      <View style={[styles.BottomLine, {}]}></View>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: 'center',
                  alignSelf: 'center',
                  position: 'absolute',
                  bottom: (mobileH * 5) / 100,
                }}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    this.send_answer();
                  }}>
                  <LinearGradient
                    style={styles.LinearButton}
                    start={{x: 1, y: 0}}
                    end={{x: 1, y: 1}}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text style={styles.Buttontxt}>
                      {Lang_chg.Send[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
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
              onPress={() => this.props.navigation.navigate('Proposals')}>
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
                  width: (mobileW * 90) / 100,
                  flexDirection: 'row',
                  marginTop: (mobileW * 5) / 100,
                  alignSelf: 'center',
                }}>
                <View
                  style={{width: (mobileW * 17) / 100, alignSelf: 'center'}}>
                  <Image
                    source={{
                      uri: config.img_url + this.state.proposal_arr.club_image,
                    }}
                    style={{
                      height: (mobileW * 14) / 100,
                      width: (mobileW * 14) / 100,
                      //borderRadius:mobileW*6/100,
                    }}
                  />
                </View>
                <View
                  style={{
                    width: (mobileW * 58) / 100,
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4.3) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.lightBlck,
                      //marginTop: mobileH * 0.5 / 100
                    }}>
                    {this.state.proposal_arr.club_name}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      marginTop: (mobileW * 0.5) / 100,
                    }}>
                    Founded in {this.state.proposal_arr.founded_years}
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
                      width: (mobileW * 5) / 100,
                      marginLeft: (mobileW * 1) / 100,
                    }}>
                    <Image
                      source={{
                        uri:
                          config.img_url +
                          this.state.proposal_arr.club_nationality_image,
                      }}
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                        marginTop: (mobileW * 1.3) / 100,
                      }}></Image>
                  </View>
                  <View style={{width: (mobileW * 15) / 100}}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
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
                  marginTop: (mobileW * 3) / 100,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.theme_color,
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  {this.state.proposal_arr.position_name}
                </Text>
                {this.state.project_id != 0 && (
                  <>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        paddingVertical: (mobileW * 2.5) / 100,
                      }}>
                      <View style={{width: (mobileW * 6) / 100}}>
                        <Image
                          source={localimag.calanderGray}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}></Image>
                      </View>
                      <View style={{width: (mobileW * 60) / 100}}>
                        {this.state.project_id == 0 ? (
                          <Text
                            style={{
                              fontSize: (mobileW * 3.3) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.greyColor,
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
                              color: Colors.greyColor,
                              marginTop: (mobileW * 0.5) / 100,
                            }}>
                            {this.state.proposal_arr.from_date_get} to{' '}
                            {this.state.proposal_arr.to_date_get}
                          </Text>
                        )}
                      </View>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                      }}>
                      <View style={{width: (mobileW * 6) / 100}}>
                        <Image
                          source={localimag.soccer_playerGray}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}></Image>
                      </View>
                      <View style={{width: (mobileW * 60) / 100}}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.3) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.greyColor,
                            marginTop: (mobileW * 0.5) / 100,
                          }}>
                          {this.state.proposal_arr.age} {'Y/O'}
                        </Text>
                      </View>
                    </View>
                  </>
                )}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.greyColor,
                    marginTop: (mobileH * 1) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                  }}>
                  {this.state.proposal_arr.note}
                </Text>
              </View>

              <View style={{width: (mobileW * 100) / 100, alignSelf: 'center'}}>
                {/* ---------direct proposal send to club----------------- */}
                {this.state.project_id == 0 && (
                  <View
                    style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                    <LinearGradient
                      colors={['#E9F2DF', Colors.whiteColor]}
                      start={{x: 0, y: 0}}
                      end={{x: 0, y: 1}}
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
                            source={
                              this.state.proposal_arr.player_image != null
                                ? {
                                    uri:
                                      config.img_url +
                                      this.state.proposal_arr.player_image,
                                  }
                                : localimag.userplaceholder
                            }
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
                              }}></Image>
                          </View>
                          <View style={{width: (mobileW * 15) / 100}}>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.7) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                                marginTop: (mobileH * 0.5) / 100,
                              }}>
                              {this.state.proposal_arr.player_nationality_name}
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
                      <View style={{width: (mobileW * 6) / 100}}>
                        <Image
                          source={localimag.CalenderIcon}
                          style={{
                            height: (mobileW * 4) / 100,
                            width: (mobileW * 4) / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}></Image>
                      </View>
                      <View style={{width: (mobileW * 60) / 100}}>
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
                          {this.state.proposal_arr.contract_period_to_date_get}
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
                      {this.state.proposal_arr.transfer_owner_percentage}%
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
                  </View>
                )}

                <View
                  style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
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
                          //  this.setState({askMoreInfoModal:true})
                          this.RBSheet.open()
                        }
                        activeOpacity={0.7}>
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 1.5) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 38) / 100,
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
                            {Lang_chg.answer_the_question_txt[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        // onPress={()=>{this.select_reject(7)}}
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
                          paddingVertical: (mobileH * 1.5) / 100,
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 30) / 100,
                          borderColor: Colors.DrakPink,
                          borderWidth: (mobileW * 0.4) / 100,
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
                  )}
                </View>

                {/* more info submited by you*/}
                {this.state.proposal_arr.proposal_status >= 3 &&
                  this.state.proposal_arr.proposal_status != 7 && (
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
                          $ {this.state.moreInfoDetails.transfer_price}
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
                          $ {this.state.moreInfoDetails.salary}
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
                                renderItem={({item, index}) => (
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
                          {this.state.moreInfoDetails.note}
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

                {this.state.proposal_arr.proposal_status > 3 &&
                  this.state.proposal_arr.proposal_status != 7 && (
                    <View
                      style={{
                        backgroundColor: '#f8fbf4',
                        paddingTop: (mobileH * 2) / 100,
                        paddingBottom: (mobileH * 4) / 100,
                      }}>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 4) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.DarkGreen,
                          }}>
                          {Lang_chg.scheduled_Meeting[config.language]}
                        </Text>
                        <View style={{flexDirection: 'row'}}>
                          <View style={{width: (mobileW * 70) / 100}}>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.5) / 100,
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
                              //onPress={()=>this.props.navigation.navigate('Chat1')}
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
                                  marginBottom: (mobileH * 3) / 100,
                                }}
                                // source={localimag.msgcircleIcon}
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
                                width: (mobileW * 25) / 100,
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
                                    paddingVertical: (mobileH * 1.3) / 100,
                                    borderRadius: (mobileW * 8) / 100,
                                    width: (mobileW * 23) / 100,
                                  }}
                                  start={{x: 1, y: 0}}
                                  end={{x: 1, y: 1}}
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
                                activeOpacity={0.7}
                                onPress={() => this.scheduled_other_time()}
                                style={{
                                  width: (mobileW * 40) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                  paddingVertical: (mobileH * 1.1) / 100,
                                  borderRadius: (mobileW * 8) / 100,
                                  borderColor: Colors.lightGreen1,
                                  borderWidth: 1,
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.8) / 100,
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
                    </View>
                  )}
                {this.state.proposal_arr.proposal_status == 9 && (
                  <View
                    style={{
                      width: mobileW,
                      justifyContent: 'center',
                      flexDirection: 'row',
                      alignItems: 'center',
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
            </KeyboardAwareScrollView>
          </View>
        </SafeAreaView>
      </View>
    ) : (
      <></>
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
