import React, {Component} from 'react';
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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import FooterTeam from '../Provider/FooterTeam';
import LinearGradient from 'react-native-linear-gradient';

import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
import {Linking} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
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

export default class T_ProposalsDetail extends Component {
  // _didFocusSubscription;
  // _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      proposalRequestArr: [
        {id: 0, image: localimag.boy3, name: 'Alex james, 20', status: true},
        {
          id: 0,
          image: localimag.boy5,
          name: 'Michael Hopper, 20',
          status: false,
        },
      ],
      project_id: this.props.route.params.project_id,
      proposal_id: this.props.route.params.proposal_id,
      proposal_type: this.props.route.params.proposal_type, //1=by player 2-by me (send by)
      askMoreInfoModal: false,
      addQue: false,
      user_id: '',
      club_img: '',
      from_date: '',
      to_date: '',
      age: '',
      project_description: '',
      position_name: '',
      nationality_image: '',
      nationality_name: '',
      player_arr: 'NA',
      refresh: false,
      question_arr: 'NA',
      question: '',
      player_id: '',
    };
    // this._didFocusSubscription = props.navigation.addListener(
    //   'focus',
    //   payload =>
    //     BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    // );
  }
  async componentDidMount() {
    // this._willBlurSubscription = this.props.navigation.addListener(
    //   'blur',
    //   payload =>
    //     BackHandler.removeEventListener(
    //       'hardwareBackPress',
    //       this.handleBackPress,
    //     ),
    // );
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        this.getproposalbyTeam(1);
      },
    );
    this.getproposalbyTeam(0);
  }
  getproposalbyTeam = async page => {
    let {proposal_id, project_id} = this.state;
    consolepro.consolelog({proposal_id, project_id});
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);
    let user_id_get = '';
    if (result != null) {
      user_id_get = result.user_id;
      this.setState({
        user_id: result.user_id,
        club_img: result.image,
      });
    }
    // let url = config.baseURL + "club_proposal_by_me_view_details.php?user_id=" + user_id_get+'&proposal_id='+proposal_id;
    let url =
      config.baseURL +
      'club_proposal_by_player_detail.php?user_id=' +
      user_id_get +
      '&project_id=' +
      project_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data1 = obj.player_arr;
          let count = 0;
          if (data1 != 'NA') {
            // for (let i = 0; i < data1.length; i++) {
            //    if(data1[i].proposal_type==1){
            //        count=count+1
            //    }
            // }
            // if(count==0){
            //     this.setState({player_arr:'NA'})
            // }
            // else{
            //     this.setState({player_arr:data1})
            // }
            this.setState({player_arr: data1});
          }
          var data = obj.project_detail_arr;
          if (data != 'NA') {
            this.setState({
              from_date: data.from_date_get,
              to_date: data.to_date_get,
              age: data.age,
              project_description: data.project_description,
              position_name: data.position_name,
              nationality_image: data.nationality_image,
              nationality_name: data.nationality_name,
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
  add_question = () => {
    let {question_arr, question} = this.state;
    let arr = [];
    consolepro.consolelog({question_arr, question});

    if (question == '') {
      msgProvider.toast(msgText.emptyquestion[config.language], 'center');
      return false;
    }
    if (question_arr != 'NA') {
      question_arr.push(question);
      this.setState({question_arr: question_arr});
    } else {
      arr.push(question);
      this.setState({question_arr: arr});
    }
    this.setState({question: ''});
  };

  ask_more_information = () => {
    this.RBSheet.close();
    this.setState({askMoreInfoModal: false});
    let {question_arr} = this.state;
    let que = [];
    consolepro.consolelog('question', question_arr);
    if (question_arr == 'NA') {
      msgProvider.toast(msgText.emptyquestion[config.language], 'center');
      return false;
    }
    for (let i = 0; i < question_arr.length; i++) {
      que.push(question_arr[i]);
    }
    consolepro.consolelog('que', que.join(','));

    let url = config.baseURL + 'club_ask_for_more_information.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);
    data.append('proposal_id', this.state.proposal_id);
    if (this.state.project_id == 0) {
      // data.append("question", '')
      data.append('type', 0);
    } else {
      data.append('question', que.join(','));
      data.append('type', 1);
    }

    //1-must,0=not needed

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    // return false
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        //   return false
        if (obj.success == 'true') {
          // this.props.navigation.navigate('T_SubmitQue')

          this.props.navigation.navigate('T_SubmitQue', {
            proposal_id: this.state.proposal_id,
            player_id: this.state.player_id,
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
    let {player_id, proposal_id} = this.state.data;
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

  saveplayer = async (item, index) => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let user_id = await localStorage.getItemString('user_id');
    let url =
      config.baseURL +
      'recruiter_save_unsave.php?user_id=' +
      user_id +
      '&other_user_id=' +
      item.player_id +
      '&user_type=' +
      1;

    consolepro.consolelog('url recruiter_save_unsave.php', url);

    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog('run', obj);
        if (obj.success == 'true') {
          var msg = obj.msg;
          var player_arr = this.state.player_arr;
          for (let i = 0; i < player_arr.length; i++) {
            if (player_arr[i].user_id == item.user_id) {
              if (player_arr[i].saved_status == 0) {
                player_arr[i].save_status = 1;
              } else {
                player_arr[i].save_status = 0;
              }
              // player_arr[i].saved_status = !player_arr[i].saved_status
            }
          }

          this.setState({
            player_arr: player_arr,
          });
          this.getproposalbyTeam(1);

          if (obj.save_status == 'save') {
            msgProvider.toast(msg[config.language], 'center');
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

          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false,
          );
          return false;
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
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
          <RBSheet
            ref={ref => {
              this.RBSheet = ref;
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
                  marginTop: (mobileH * 4) / 100,
                }}>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.7) / 100,
                    color: Colors.lightBlck,
                  }}>
                  {Lang_chg.createQue[config.language]}
                </Text>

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
                    placeholder={'Enter Question '}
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
                      this.setState({question: txt});
                    }}
                    value={this.state.question}
                  />
                </View>
                {/* :
                        <Text style={{fontFamily:Font.FontSemiBold,
                                      fontSize:mobileW*3.3/100,
                                      color:Colors.lightBlck,
                                      marginTop:mobileW*5/100,
                                    }}
                        >Q. Whats your experience with youth between Band 12 Years old and to experience the coaching methodology
                        </Text>} */}

                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    height: (mobileW * 0.5) / 100,
                    backgroundColor: Colors.lightGray,
                    marginTop: (mobileW * 8) / 100,
                  }}></View>
              </View>
              <View
                style={{
                  width: (mobileW * 88) / 100,
                  alignSelf: 'center',
                  marginBottom: (mobileW * 2) / 100,
                  marginTop: (mobileW * 1) / 100,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    this.add_question();
                  }}
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 45) / 100,
                    alignSelf: 'center',
                    marginBottom: (mobileW * 10) / 100,
                    marginTop: (mobileW * 10) / 100,
                  }}>
                  <LinearGradient
                    style={{
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 43) / 100,
                      paddingVertical: (mobileW * 2.5) / 100,
                    }}
                    start={{x: 1, y: 0}}
                    end={{x: 1, y: 1}}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                        textAlign: 'center',
                      }}>
                      {Lang_chg.AddQue[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    this.ask_more_information();
                  }}
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 43) / 100,
                    alignSelf: 'center',
                    borderRadius: (mobileW * 8) / 100,
                    borderColor: Colors.greentabbottom,
                    borderWidth: 1,
                    paddingVertical: (mobileW * 2.5) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.submit_txt[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
              {this.state.question_arr != 'NA' && (
                <FlatList
                  data={this.state.question_arr}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingRight: (mobileW * 4) / 100,
                  }}
                  renderItem={({item, index}) => (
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
            </KeyboardAwareScrollView>
          </RBSheet>

          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              paddingTop: (mobileH * 1) / 100,
              alignSelf: 'center',
              flexDirection: 'row',
            }}>
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.BackArrow}></Image>
            </TouchableOpacity>
            <View style={{width: (mobileW * 70) / 100, alignSelf: 'center'}}>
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
              style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}></View>
          </View>
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,

              // paddingBottom: mobileH * 30 / 100
            }}
            keyboardShouldPersistTaps="handled">
            <View
              style={{
                width: (mobileW * 100) / 100,
                alignSelf: 'center',
                height: mobileH,
              }}>
              <View style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.9) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.ProposalDetail[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: 'row',
                  marginTop: (mobileW * 5) / 100,
                  alignSelf: 'center',
                }}>
                <View
                  style={{width: (mobileW * 12) / 100, alignSelf: 'center'}}>
                  <Image
                    source={{uri: config.img_url + this.state.club_img}}
                    style={{
                      height: (mobileW * 10) / 100,
                      width: (mobileW * 10) / 100,
                    }}
                  />
                </View>

                <View
                  style={{width: (mobileW * 50) / 100, alignSelf: 'center'}}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      //marginTop: mobileH * 0.5 / 100
                    }}>
                    {this.state.position_name}
                  </Text>

                  <View style={{flexDirection: 'row'}}>
                    <View style={{width: (mobileW * 5) / 100}}>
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
                    <View style={{width: (mobileW * 15) / 100}}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.lightBlck,
                          marginTop: (mobileH * 0.5) / 100,
                        }}>
                        {this.state.nationality_name}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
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
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.greyColor,
                      marginTop: (mobileH * 0.5) / 100,
                    }}>
                    {this.state.from_date} to {this.state.to_date}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                  marginTop: (mobileW * 1) / 100,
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
                      fontFamily: Font.FontMedium,
                      color: Colors.greyColor,
                      marginTop: (mobileH * 0.5) / 100,
                    }}>
                    {this.state.age} Y/O
                  </Text>
                </View>
              </View>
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
                  {this.state.project_description}
                </Text>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.5) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 4) / 100,
                }}></View>
              <View style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.9) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {Lang_chg.ProposalRequest[config.language]}
                </Text>
              </View>
              {this.state.player_arr != 'NA' ? (
                <FlatList
                  data={this.state.player_arr}
                  contentContainerStyle={{marginTop: (mobileW * 3) / 100}}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item, index}) => (
                    //    item.proposal_type==1 &&
                    <TouchableOpacity
                      onPress={() => {
                        // item.proposal_status>=2 &&
                        this.props.navigation.navigate('T_SubmitQue', {
                          proposal_id: item.proposal_id,
                          player_id: item.player_id,
                        });
                      }}>
                      <LinearGradient
                        colors={['#E9F2DF', Colors.whiteColor]}
                        start={{x: 0, y: 0}}
                        end={{x: 0, y: 1}}
                        style={{
                          backgroundColor: Colors.whiteColor,
                          paddingVertical: (mobileH * 2) / 100,
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileH * 1) / 100,
                          borderWidth: 1,
                          borderColor: Colors.lightGreen1,
                          borderRadius: (mobileW * 1.5) / 100,
                        }}>
                        <View
                          style={{
                            width: (mobileW * 80) / 100,
                            flexDirection: 'row',
                            marginBottom: (mobileW * 1) / 100,
                            alignSelf: 'center',
                          }}>
                          <View
                            style={{
                              width: (mobileW * 10) / 100,
                              alignSelf: 'center',
                            }}>
                            <Image
                              source={{
                                uri: config.img_url + item.player_image,
                              }}
                              style={{
                                height: (mobileW * 8.5) / 100,
                                width: (mobileW * 8.5) / 100,
                                borderRadius: (mobileW * 4.3) / 100,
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
                              }}>
                              {item.player_name}, {item.player_age}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 3) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.greentabbottom,
                              }}>
                              {item.player_position_name}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 20) / 100,
                              flexDirection: 'row',
                              justifyContent: 'flex-end',
                            }}>
                            {/* <View style={{width:mobileW*4/100,marginLeft:mobileW*1/100}}> */}
                            <Image
                              source={{
                                uri:
                                  config.img_url +
                                  item.player_nationality_image,
                              }}
                              style={{
                                height: (mobileW * 3.5) / 100,
                                width: (mobileW * 3.5) / 100,
                                marginTop: (mobileW * 1) / 100,
                              }}></Image>
                            {/* </View> */}

                            <Text
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.lightBlck,
                                marginTop: (mobileH * 0.5) / 100,
                                marginLeft: (mobileW * 1) / 100,
                              }}>
                              {item.player_nationality_name}
                            </Text>
                          </View>
                        </View>

                        <View
                          style={{
                            width: (mobileW * 80) / 100,
                            alignSelf: 'center',
                            flexDirection: 'row',
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {item.proposal_status == 0 && (
                            <>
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
                                    this.setState({
                                      proposal_id: item.proposal_id,
                                      player_id: item.player_id,
                                    }),
                                      this.RBSheet.open();
                                  }}
                                  activeOpacity={0.7}>
                                  <LinearGradient
                                    style={{
                                      paddingVertical: (mobileH * 0.6) / 100,
                                      borderRadius: (mobileW * 8) / 100,
                                      width: (mobileW * 32) / 100,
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
                                      {
                                        Lang_chg.AskMoreInformation[
                                          config.language
                                        ]
                                      }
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
                                    activeOpacity={0.7}
                                    onPress={() => {
                                      this.select_reject(7);
                                    }}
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
                            </>
                          )}
                          {item.proposal_status > 1 && (
                            <View
                              style={{
                                flexDirection: 'row',
                                width: (mobileW * 73) / 100,
                              }}>
                              {item.proposal_status != 9 &&
                                item.proposal_status != 0 && (
                                  <Image
                                    resizeMode="contain"
                                    style={{
                                      width: (mobileW * 1.5) / 100,
                                      height: (mobileW * 1.5) / 100,
                                      marginTop: (mobileH * 1) / 100,
                                    }}
                                    source={localimag.groupColor1}></Image>
                                )}
                              {item.proposal_status == 9 ? (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontBold,
                                    color: Colors.Greentxt1,
                                    marginTop: (mobileH * 0.5) / 100,
                                    marginLeft: (mobileW * 1) / 100,
                                  }}>
                                  {
                                    Lang_chg.selecetd_player_txt[
                                      config.language
                                    ]
                                  }
                                </Text>
                              ) : item.proposal_status == 2 ? (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontBold,
                                    color: Colors.DrakPink,
                                    marginTop: (mobileH * 0.5) / 100,
                                    marginLeft: (mobileW * 1) / 100,
                                  }}>
                                  {Lang_chg.Pending[config.language]}
                                </Text>
                              ) : item.proposal_status == 7 ? (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontBold,
                                    color: Colors.DrakPink,
                                    marginTop: (mobileH * 0.5) / 100,
                                    marginLeft: (mobileW * 1) / 100,
                                  }}>
                                  {Lang_chg.Rejected_txt[config.language]}
                                </Text>
                              ) : (
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontBold,
                                    color: Colors.DrakPink,
                                    marginTop: (mobileH * 0.5) / 100,
                                    marginLeft: (mobileW * 1) / 100,
                                  }}>
                                  {
                                    Lang_chg.you_have_received_a[
                                      config.language
                                    ]
                                  }
                                </Text>
                              )}
                            </View>
                          )}

                          <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => this.saveplayer(item, index)}
                            style={{
                              width: (mobileW * 7) / 100,
                              alignSelf: 'flex-end',
                              alignItems: 'flex-end',
                            }}>
                            {item.save_status == 0 ? (
                              <Image
                                source={localimag.BookmarkIcon}
                                style={{
                                  height: (mobileW * 5) / 100,
                                  width: (mobileW * 5) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}></Image>
                            ) : (
                              <Image
                                source={localimag.BookmarkIcon}
                                style={{
                                  height: (mobileW * 5) / 100,
                                  width: (mobileW * 5) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                  tintColor: Colors.greentabbottom,
                                }}></Image>
                            )}
                          </TouchableOpacity>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}></FlatList>
              ) : (
                <View
                  style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      textAlign: 'center',
                      fontFamily: Font.FontMedium,
                      color: Colors.black_color,
                      marginTop: (mobileH * 5) / 100,
                    }}>
                    {Lang_chg.nosavedPlayersav[config.language]}
                  </Text>
                </View>
              )}
            </View>
          </KeyboardAwareScrollView>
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
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
  },
  BottomLine: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.black_color,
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
    width: (mobileW * 77) / 100,
    color: Colors.Grey1,
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 88) / 100,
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
});
