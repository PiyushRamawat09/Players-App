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
class T_proposals extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 1,
      headerList: [
        {
          id: 0,
          name: Lang_chg.ProposalsBy[config.language],
          name1: Lang_chg.players[config.language],
          status: false,
        },
        {
          id: 1,
          name: Lang_chg.ProposalsBy[config.language],
          name1: Lang_chg.me[config.language],
          status: true,
        },
        {
          id: 2,
          name: Lang_chg.ProposalsBy[config.language],
          name1: Lang_chg.Recruiters[config.language],
          status: false,
        },
        {
          id: 3,
          name: Lang_chg.ProposalsBy[config.language],
          name1: Lang_chg.Clubs[config.language],
          status: false,
        },
      ],
      imageArr: [
        {id: 0, img: localimag.whitebglogo},
        {id: 1, img: localimag.whitebglogo},
        {id: 2, img: localimag.boy4},
      ],
      pandingStatus: false,
      proposal_by_R: [],
      proposal_by_R1: [],
      proposal_by_players: [],
      proposal_by_players1: [],
      proposal_by_me: [],
      proposal_by_me1: [],
      user_id: '',
      proposal_by_club: [],
      proposal_by_club1: [],
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }
  async componentDidMount() {
    consolepro.consolelog('126126162126');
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
        this.getAllProposals(1);
      },
    );
    this.getAllProposals(0);
  }
  handleBackPress = () => {
    return true;
  };
  getAllProposals = async page => {
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});

      let url =
        config.baseURL + 'club_get_all_proposal.php?user_id=' + user_id_get;

      consolepro.consolelog('url', url);
      apifuntion
        .getApi(url, page)
        .then(obj => {
          consolepro.consolelog(obj);
          if (obj.success == 'true') {
            consolepro.consolelog('obj', obj);
            this.setState({refresh: false});

            var data1 = obj.first_tab_arr;
            var data2 = obj.second_tab_arr;
            var data3 = obj.third_tab_arr;
            var data4 = obj.fourth_tab_arr;
            if (data1 != 'NA') {
              this.setState({
                proposal_by_players: data1,
                proposal_by_players1: data1,
              });
            } else {
              this.setState({
                proposal_by_players: [],
                proposal_by_players1: [],
              });
            }
            if (data2 != 'NA') {
              this.setState({proposal_by_me: data2, proposal_by_me1: data2});
            } else {
              this.setState({proposal_by_me: [], proposal_by_me1: []});
            }
            if (data3 != 'NA') {
              this.setState({proposal_by_R: data3, proposal_by_R1: data3});
            } else {
              this.setState({proposal_by_R: [], proposal_by_R1: []});
            }
            if (data4 != 'NA') {
              this.setState({
                proposal_by_club: data4,
                proposal_by_club1: data4,
              });
            } else {
              this.setState({proposal_by_club: [], proposal_by_club1: []});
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
    }
  };
  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    // consolepro.consolelog('category_arr',category_arr)
    // consolepro.consolelog('id',id)
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
    if (id == 1) {
      consolepro.consolelog('id', id);
      setTimeout(() => {
        this.chnageStatus();
      }, 3000);
    }
  };
  chnageStatus = () => {
    this.setState({pandingStatus: true});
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

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Header start */}
          <View
            style={{
              width: (mobileW * 100) / 100,
              alignSelf: 'center',
              flexDirection: 'row',
            }}>
            <View
              style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}></View>
            <View
              style={{
                width: (mobileW * 80) / 100,
                alignSelf: 'center',
                marginTop: (mobileH * 0.5) / 100,
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  paddingTop: (mobileH * 1) / 100,
                  textAlign: 'center',
                }}>
                {Lang_chg.Proposals[config.language]}
              </Text>
            </View>
            <View style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => this.props.navigation.navigate('Inbox')}
                style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}>
                <Image
                  resizeMode="contain"
                  style={{
                    width: (mobileW * 5.5) / 100,
                    height: (mobileW * 5.5) / 100,
                    marginTop: (mobileW * 2) / 100,
                  }}
                  source={localimag.msgGreen}></Image>
              </TouchableOpacity>
            </View>
          </View>
          {/* Header end*/}
          {/* line */}
          <View
            style={{
              width: (mobileW * 100) / 100,
              height: (mobileW * 0.5) / 100,
              backgroundColor: Colors.lightGray,
              marginTop: (mobileW * 4) / 100,
            }}></View>
          {/* tab view start */}
          <View style={{width: (mobileW * 100) / 100, alignSelf: 'center'}}>
            <View>
              <FlatList
                data={this.state.headerList}
                contentContainerStyle={{
                  marginTop: (mobileW * 3) / 100,
                  marginVertical: (mobileH * 1) / 100,
                }}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                showsVerticalScrollIndicator={true}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      this.getView(item, index);
                    }}
                    style={[
                      {
                        paddingBottom: (mobileH * 1) / 100,
                        width: (mobileW * 30) / 100,
                      },
                      item.status == true
                        ? {
                            borderBottomColor: Colors.greentabbottom,
                            borderBottomWidth: (mobileW * 1) / 100,
                          }
                        : {
                            borderBottomColor: Colors.lightGray,
                            borderBottomWidth: 1,
                          },
                    ]}>
                    <Text
                      style={{
                        textAlign: 'center',
                        fontFamily: Font.FontSemiBold,
                        color:
                          item.status == true
                            ? Colors.black_color
                            : Colors.Grey2,
                        fontSize: (mobileW * 3.5) / 100,
                      }}
                      numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text
                      style={{
                        textAlign: 'center',
                        fontFamily: Font.FontSemiBold,
                        color:
                          item.status == true
                            ? Colors.black_color
                            : Colors.Grey2,
                        fontSize: (mobileW * 3.5) / 100,
                      }}
                      numberOfLines={1}>
                      {item.name1}
                    </Text>
                  </TouchableOpacity>
                )}></FlatList>
            </View>
          </View>
          {/* tab view end */}
          <ScrollView
            style={{backgroundColor: '#fff'}}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 40) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}>
            {this.state.tabId == 0 && (
              <>
                {this.state.proposal_by_players.length > 0 ? (
                  <View>
                    <>
                      {this.state.proposal_by_players.map(data => {
                        return (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            {data.project_id != 0 ? (
                              <View>
                                {data.send_by == 2 ? ( //proposal by rectuiter to player and player to club
                                  <TouchableOpacity
                                    activeOpacity={0.9}
                                    onPress={() =>
                                      this.props.navigation.navigate(
                                        'ProposalByPlayer_throughRecruiter',
                                        {
                                          project_id: data.project_id,
                                          proposal_id: data.proposal_id,
                                          player_id: data.player_id,
                                        },
                                      )
                                    }>
                                    <LinearGradient
                                      colors={['#E2EDD3', Colors.whiteColor]}
                                      start={{x: 0, y: 0}}
                                      end={{x: 0, y: 1}}
                                      style={{
                                        backgroundColor: Colors.whiteColor,
                                        elevation: Font.elevation,
                                        shadowColor: '#000',
                                        shadowOffset: {width: 0, height: 0},
                                        shadowOpacity: 0.1,
                                        shadowRadius: 5,
                                        paddingVertical: (mobileH * 2) / 100,
                                        width: (mobileW * 90) / 100,
                                        alignSelf: 'center',
                                        marginTop: (mobileW * 2) / 100,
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
                                            width: (mobileW * 12) / 100,
                                            alignSelf: 'center',
                                          }}>
                                          <Image
                                            source={{
                                              uri:
                                                config.img_url +
                                                data.player_image,
                                            }}
                                            style={{
                                              height: (mobileW * 8.5) / 100,
                                              width: (mobileW * 8.5) / 100,
                                              borderRadius:
                                                (mobileW * 4.3) / 100,
                                            }}
                                          />
                                        </View>
                                        <View
                                          style={{
                                            width: (mobileW * 50) / 100,
                                            alignSelf: 'center',
                                            flexDirection: 'row',
                                          }}>
                                          <Text
                                            style={{
                                              fontSize: (mobileW * 3.5) / 100,
                                              fontFamily: Font.FontSemiBold,
                                              color: Colors.black_color,
                                            }}>
                                            {data.player_name},{' '}
                                            {data.player_age}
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
                                              marginLeft: (mobileW * 5) / 100,
                                            }}>
                                            <Image
                                              source={{
                                                uri:
                                                  config.img_url +
                                                  data.player_nationality_image,
                                              }}
                                              style={{
                                                height: (mobileW * 4) / 100,
                                                width: (mobileW * 4) / 100,
                                                marginTop: (mobileW * 1) / 100,
                                              }}></Image>
                                          </View>
                                          <View
                                            style={{
                                              width: (mobileW * 15) / 100,
                                            }}>
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 3) / 100,
                                                fontFamily: Font.FontSemiBold,
                                                color: Colors.black_color,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {data.player_nationality_name}
                                            </Text>
                                          </View>
                                        </View>
                                      </View>

                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                        }}>
                                        <View
                                          style={{
                                            width: (mobileW * 60) / 100,
                                            alignSelf: 'center',
                                          }}>
                                          <Text
                                            style={{
                                              fontSize: (mobileW * 3.5) / 100,
                                              fontFamily: Font.FontSemiBold,
                                              color: Colors.Greentxt,
                                              marginTop: (mobileH * 0.5) / 100,
                                            }}>
                                            {data.position_name}
                                          </Text>
                                        </View>
                                      </View>

                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                          marginTop: (mobileW * 1) / 100,
                                        }}>
                                        <Text
                                          numberOfLines={2}
                                          style={{
                                            fontSize: (mobileW * 3) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.Grey1,
                                            marginTop: (mobileH * 0.5) / 100,
                                          }}>
                                          {data.description}
                                        </Text>
                                      </View>
                                      {/* schedule_Meeting  btn*/}
                                      {/* {data.reply_status==8 &&
                            <View style={{width:mobileW*80/100,
                                        alignSelf:'center',
                                        flexDirection:'row',
                                        marginTop:mobileW*2/100,
                                        }}>
                        
                                <View style={{width:mobileW*36/100,alignSelf:'center'}}>
                                <TouchableOpacity style={{width:mobileW*30/100,
                                                            marginTop:mobileW*1/100,
                                                        }}
                                    activeOpacity={0.7}>
                                    <LinearGradient
                                        style={{
                                                paddingVertical: mobileH * 0.9 / 100,
                                            
                                                borderRadius: mobileW * 8 / 100,
                                                width:mobileW*35/100,
                                                }}
                                        start={{ x: 1, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                                    >
                                        <Text style={{fontSize: mobileW * 2.8 / 100,
                                                        fontFamily: Font.FontSemiBold,
                                                        color: Colors.whiteColor,
                                                        textAlign:'center',
                                                        }}>{Lang_chg.schedule_Meeting[config.language]}</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                                </View>
                                <View style={{width:mobileW*40/100,alignSelf:'center'}}>
                                <TouchableOpacity style={{width:mobileW*30/100,
                                                        marginTop:mobileW*1/100,
                                                        }}
                                    activeOpacity={0.7}>
                                    <TouchableOpacity
                                        style={{
                                                paddingVertical: mobileH * 0.7 / 100,
                                                borderRadius: mobileW * 8 / 100,
                                                width:mobileW*18/100,
                                                borderColor:Colors.pitch,
                                                borderWidth:1,
                                                borderRadius:mobileW*4/100,
                                                }}
                
                                    >
                                        <Text style={{fontSize: mobileW * 2.8 / 100,
                                                        fontFamily: Font.FontSemiBold,
                                                        color: Colors.DrakPink,
                                                        textAlign:'center',
                                                        }}>{Lang_chg.Reject[config.language]}</Text>
                                    </TouchableOpacity>
                                </TouchableOpacity>
                                </View>
                            </View>
                            } */}
                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                          alignItems: 'center',
                                        }}>
                                        {data.reply_status > 1 && (
                                          <>
                                            <View
                                              style={{
                                                width: (mobileW * 3) / 100,
                                                alignSelf: 'center',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                              }}>
                                              {data.reply_status == 9 ? (
                                                <View
                                                  style={{
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                    borderRadius:
                                                      (mobileW * 5) / 100,
                                                    width:
                                                      (mobileW * 1.5) / 100,
                                                    height:
                                                      (mobileW * 1.5) / 100,
                                                    backgroundColor:
                                                      Colors.ButtonGreen,
                                                  }}></View>
                                              ) : (
                                                <Image
                                                  resizeMode="contain"
                                                  style={{
                                                    width:
                                                      (mobileW * 1.5) / 100,
                                                    height:
                                                      (mobileW * 1.5) / 100,
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                  }}
                                                  source={
                                                    localimag.groupColor1
                                                  }></Image>
                                              )}
                                            </View>
                                            <View
                                              style={{
                                                width: (mobileW * 60) / 100,
                                                alignSelf: 'center',
                                              }}>
                                              {data.reply_status == 9 ? (
                                                <Text
                                                  style={{
                                                    fontSize:
                                                      (mobileW * 2.5) / 100,
                                                    fontFamily: Font.FontBold,
                                                    color: Colors.Greentxt1,
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                  }}>
                                                  {
                                                    Lang_chg
                                                      .selecetd_player_txt[
                                                      config.language
                                                    ]
                                                  }
                                                </Text>
                                              ) : data.reply_status == 7 ? (
                                                <Text
                                                  style={{
                                                    fontSize:
                                                      (mobileW * 2.5) / 100,
                                                    fontFamily: Font.FontBold,
                                                    color: Colors.DrakPink,
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                  }}>
                                                  {
                                                    Lang_chg.Rejected_txt[
                                                      config.language
                                                    ]
                                                  }
                                                </Text>
                                              ) : data.reply_status == 2 ? (
                                                <Text
                                                  style={{
                                                    fontSize:
                                                      (mobileW * 2.5) / 100,
                                                    fontFamily: Font.FontBold,
                                                    color: Colors.DrakPink,
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                  }}>
                                                  {
                                                    Lang_chg.Pending[
                                                      config.language
                                                    ]
                                                  }
                                                </Text>
                                              ) : (
                                                <Text
                                                  style={{
                                                    fontSize:
                                                      (mobileW * 2.5) / 100,
                                                    fontFamily: Font.FontBold,
                                                    color: Colors.DrakPink,
                                                    marginTop:
                                                      (mobileH * 0.5) / 100,
                                                  }}>
                                                  {
                                                    Lang_chg
                                                      .you_have_received_a[
                                                      config.language
                                                    ]
                                                  }
                                                </Text>
                                              )}
                                            </View>
                                          </>
                                        )}
                                      </View>
                                    </LinearGradient>
                                  </TouchableOpacity>
                                ) : (
                                  <TouchableOpacity
                                    activeOpacity={0.9}
                                    onPress={() =>
                                      this.props.navigation.navigate(
                                        'T_ProposalsDetail',
                                        {
                                          proposal_id: 0,
                                          project_id: data.project_id,
                                          proposal_type: 2,
                                        },
                                      )
                                    }>
                                    <LinearGradient
                                      colors={['#E2EDD3', Colors.whiteColor]}
                                      start={{x: 0, y: 0}}
                                      end={{x: 0, y: 1}}
                                      style={{
                                        backgroundColor: Colors.whiteColor,
                                        elevation: Font.elevation,
                                        shadowColor: '#000',
                                        shadowOffset: {width: 0, height: 0},
                                        shadowOpacity: 0.1,
                                        shadowRadius: 5,
                                        paddingVertical: (mobileH * 2) / 100,
                                        width: (mobileW * 90) / 100,
                                        alignSelf: 'center',
                                        //paddingBottom: mobileH * 2.5 / 100,
                                        marginTop: (mobileW * 2) / 100,
                                        borderWidth: 1,
                                        borderColor: Colors.lightGreen1,
                                        borderRadius: (mobileW * 1.5) / 100,
                                      }}>
                                      {/*  */}
                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                        }}>
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 3.5) / 100,
                                            fontFamily: Font.FontSemiBold,
                                            color: Colors.greentabbottom,
                                            marginTop: (mobileH * 0.5) / 100,
                                          }}>
                                          {data.position_name}
                                        </Text>
                                      </View>
                                      <View
                                        style={{
                                          flexDirection: 'row',
                                          alignItems: 'center',
                                          alignSelf: 'center',
                                          width: (mobileW * 80) / 100,
                                          marginTop: (mobileH * 1) / 100,
                                        }}>
                                        {/* <TouchableOpacity
                                            activeOpacity={0.7}
                                        // onPress={() => { this.props.navigation.navigate('Notifications') }}
                                        > */}
                                        <View
                                          style={{width: (mobileW * 5) / 100}}>
                                          <Image
                                            style={{
                                              height: (mobileW * 3.5) / 100,
                                              width: (mobileW * 3.5) / 100,
                                            }}
                                            resizeMode="contain"
                                            source={
                                              localimag.calanderGray
                                            }></Image>
                                        </View>
                                        {/* </TouchableOpacity> */}
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 2.9) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.Grey1,
                                            marginLeft: (mobileW * 1) / 100,
                                          }}>
                                          {data.from_date_get} to{' '}
                                          {data.to_date_get}
                                        </Text>
                                      </View>
                                      {/* ==================user view============= */}
                                      <View
                                        style={{
                                          flexDirection: 'row',
                                          alignSelf: 'center',
                                          width: (mobileW * 80) / 100,
                                          alignItems: 'center',
                                          marginTop: (mobileH * 1) / 100,
                                        }}>
                                        <View
                                          style={{width: (mobileW * 5) / 100}}>
                                          <Image
                                            style={{
                                              height: (mobileW * 4) / 100,
                                              width: (mobileW * 4) / 100,
                                            }}
                                            resizeMode="contain"
                                            source={
                                              localimag.soccer_playerGray
                                            }></Image>
                                        </View>
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 2.9) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.Grey1,
                                            marginLeft: (mobileW * 1) / 100,
                                          }}>
                                          {data.age} {'Y/O'}
                                        </Text>
                                      </View>
                                      {/*  */}
                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                          marginTop: (mobileW * 1) / 100,
                                        }}>
                                        <Text
                                          numberOfLines={2}
                                          style={{
                                            fontSize: (mobileW * 3) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.Grey1,
                                            marginTop: (mobileH * 0.5) / 100,
                                          }}>
                                          {data.project_description}
                                        </Text>
                                      </View>
                                      {/* line */}
                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          height: (mobileW * 0.5) / 100,
                                          backgroundColor: Colors.lightGray,
                                          marginTop: (mobileW * 4) / 100,
                                          alignSelf: 'center',
                                        }}></View>
                                      <View
                                        style={{
                                          width: (mobileW * 80) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                          marginTop: (mobileW * 4) / 100,
                                        }}>
                                        <View
                                          style={{
                                            width: (mobileW * 50) / 100,
                                            alignSelf: 'center',
                                          }}>
                                          {/* {this.state.project_arr.map((data) => {
                            return ( */}
                                          <FlatList
                                            data={data.player_images}
                                            horizontal={true}
                                            showsHorizontalScrollIndicator={
                                              false
                                            }
                                            contentContainerStyle={{
                                              paddingRight: (mobileW * 4) / 100,
                                            }}
                                            renderItem={({item, index}) => (
                                              <View style={{}}>
                                                {/* -----------Images---------- */}
                                                <View
                                                  style={{
                                                    flexDirection: 'row',
                                                    alignSelf: 'center',
                                                    alignItems: 'center',
                                                    width: (mobileW * 5) / 100,
                                                  }}>
                                                  {index == 2 ? (
                                                    <ImageBackground
                                                      imageStyle={{
                                                        borderRadius:
                                                          (mobileW * 4) / 100,
                                                        backgroundColor:
                                                          Colors.black_color,
                                                        opacity: 0.5,
                                                      }}
                                                      style={{
                                                        width:
                                                          (mobileW * 8) / 100,
                                                        height:
                                                          (mobileW * 8) / 100,
                                                      }}
                                                      source={{
                                                        uri:
                                                          config.img_url +
                                                          item.player_image,
                                                      }}>
                                                      <Text
                                                        style={{
                                                          fontFamily:
                                                            Font.FontMedium,
                                                          fontSize:
                                                            (mobileW * 4.5) /
                                                            100,
                                                          color:
                                                            Colors.whiteColor,
                                                          textAlign: 'center',
                                                          marginTop:
                                                            (mobileW * 1) / 100,
                                                        }}>
                                                        +2
                                                      </Text>
                                                    </ImageBackground>
                                                  ) : (
                                                    <Image
                                                      style={{
                                                        width:
                                                          (mobileW * 8) / 100,
                                                        height:
                                                          (mobileW * 8) / 100,
                                                        borderRadius:
                                                          (mobileW * 4) / 100,
                                                      }}
                                                      source={{
                                                        uri:
                                                          config.img_url +
                                                          item.player_image,
                                                      }}></Image>
                                                  )}
                                                  {/* ----------------- */}
                                                </View>
                                              </View>
                                            )}
                                          />
                                        </View>
                                        <TouchableOpacity
                                          style={{
                                            width: (mobileW * 30) / 100,
                                            marginTop: (mobileW * 1) / 100,
                                          }}
                                          onPress={() =>
                                            this.props.navigation.navigate(
                                              'T_ProposalsDetail',
                                              {
                                                proposal_id: 0,
                                                project_id: data.project_id,
                                                proposal_type: 2,
                                              },
                                            )
                                          }
                                          activeOpacity={0.7}>
                                          <LinearGradient
                                            style={{
                                              paddingVertical:
                                                (mobileH * 0.8) / 100,
                                              alignSelf: 'flex-end',
                                              //justifyContent:'flex-end',
                                              //alignItems: 'center',
                                              borderRadius: (mobileW * 8) / 100,
                                              width: (mobileW * 25) / 100,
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
                                              {
                                                Lang_chg.viewProfiles[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          </LinearGradient>
                                        </TouchableOpacity>
                                      </View>
                                    </LinearGradient>
                                  </TouchableOpacity>
                                )}
                              </View>
                            ) : (
                              <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => {
                                  data.send_by == 2 // send by club to player
                                    ? this.props.navigation.navigate(
                                        'T_proposalDetailsByPlayer',
                                        {
                                          proposal_id: data.proposal_id,
                                          project_id: data.project_id,
                                          type: 1,
                                          player_id: data.player_id,
                                        },
                                      )
                                    : // alert('hii')
                                      this.props.navigation.navigate(
                                        'T_ProposalDetailPlayer',
                                        {
                                          proposal_id: data.proposal_id,
                                          project_id: data.project_id,
                                          type: 1,
                                        },
                                      );
                                }}>
                                {/* //    onPress={()=>this.props.navigation.navigate('T_SubmitQue',{'proposal_id':data.proposal_id,'player_id':data.player_id})}> */}

                                <LinearGradient
                                  colors={['#E2EDD3', Colors.whiteColor]}
                                  start={{x: 0, y: 0}}
                                  end={{x: 0, y: 1}}
                                  style={{
                                    backgroundColor: Colors.whiteColor,
                                    elevation: Font.elevation,
                                    shadowColor: '#000',
                                    shadowOffset: {width: 0, height: 0},
                                    shadowOpacity: 0.1,
                                    shadowRadius: 5,
                                    paddingVertical: (mobileH * 2) / 100,
                                    width: (mobileW * 90) / 100,
                                    alignSelf: 'center',
                                    marginTop: (mobileW * 2) / 100,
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
                                        width: (mobileW * 12) / 100,
                                        alignSelf: 'center',
                                      }}>
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url + data.player_image,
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
                                        flexDirection: 'row',
                                      }}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                        }}>
                                        {data.player_name}, {data.player_age}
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
                                          marginLeft: (mobileW * 5) / 100,
                                        }}>
                                        <Image
                                          source={{
                                            uri:
                                              config.img_url +
                                              data.player_nationality_image,
                                          }}
                                          style={{
                                            height: (mobileW * 4) / 100,
                                            width: (mobileW * 4) / 100,
                                            marginTop: (mobileW * 1) / 100,
                                          }}></Image>
                                      </View>
                                      <View
                                        style={{width: (mobileW * 15) / 100}}>
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 3) / 100,
                                            fontFamily: Font.FontSemiBold,
                                            color: Colors.black_color,
                                            marginTop: (mobileH * 0.5) / 100,
                                          }}>
                                          {data.player_nationality_name}
                                        </Text>
                                      </View>
                                    </View>
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: 'center',
                                      flexDirection: 'row',
                                    }}>
                                    <View
                                      style={{
                                        width: (mobileW * 60) / 100,
                                        alignSelf: 'center',
                                      }}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.Greentxt,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {data.position_name}
                                      </Text>
                                    </View>
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: 'center',
                                      flexDirection: 'row',
                                      marginTop: (mobileW * 1) / 100,
                                    }}>
                                    <Text
                                      numberOfLines={2}
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.Grey1,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}>
                                      {data.description}
                                    </Text>
                                  </View>
                                  {data.reply_status == 0 && (
                                    <View
                                      style={{
                                        width: (mobileW * 80) / 100,
                                        alignSelf: 'center',
                                        flexDirection: 'row',
                                        marginTop: (mobileW * 2) / 100,
                                      }}>
                                      <View
                                        style={{
                                          width: (mobileW * 36) / 100,
                                          alignSelf: 'center',
                                        }}>
                                        <TouchableOpacity
                                          style={{
                                            width: (mobileW * 30) / 100,
                                            marginTop: (mobileW * 1) / 100,
                                          }}
                                          activeOpacity={0.7}>
                                          <LinearGradient
                                            style={{
                                              paddingVertical:
                                                (mobileH * 0.9) / 100,

                                              borderRadius: (mobileW * 8) / 100,
                                              width: (mobileW * 35) / 100,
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
                                        <TouchableOpacity
                                          style={{
                                            width: (mobileW * 30) / 100,
                                            marginTop: (mobileW * 1) / 100,
                                          }}
                                          activeOpacity={0.7}>
                                          <TouchableOpacity
                                            style={{
                                              paddingVertical:
                                                (mobileH * 0.7) / 100,
                                              borderRadius: (mobileW * 8) / 100,
                                              width: (mobileW * 18) / 100,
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
                                        </TouchableOpacity>
                                      </View>
                                    </View>
                                  )}
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: 'center',
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                    }}>
                                    {data.reply_status > 1 && (
                                      <>
                                        <View
                                          style={{
                                            width: (mobileW * 3) / 100,
                                            alignSelf: 'center',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                          }}>
                                          {data.reply_status == 9 ? (
                                            <View
                                              style={{
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                                borderRadius:
                                                  (mobileW * 5) / 100,
                                                width: (mobileW * 1.5) / 100,
                                                height: (mobileW * 1.5) / 100,
                                                backgroundColor:
                                                  Colors.ButtonGreen,
                                              }}></View>
                                          ) : (
                                            <Image
                                              resizeMode="contain"
                                              style={{
                                                width: (mobileW * 1.5) / 100,
                                                height: (mobileW * 1.5) / 100,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}
                                              source={
                                                localimag.groupColor1
                                              }></Image>
                                          )}
                                        </View>
                                        <View
                                          style={{
                                            width: (mobileW * 60) / 100,
                                            alignSelf: 'center',
                                          }}>
                                          {data.reply_status == 9 ? (
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontBold,
                                                color: Colors.Greentxt1,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {
                                                Lang_chg.selecetd_player_txt[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          ) : data.reply_status == 7 ? (
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontBold,
                                                color: Colors.DrakPink,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {
                                                Lang_chg.Rejected_txt[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          ) : data.reply_status == 2 ? (
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontBold,
                                                color: Colors.DrakPink,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {
                                                Lang_chg.Pending[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          ) : (
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontBold,
                                                color: Colors.DrakPink,
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {
                                                Lang_chg.you_have_received_a[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          )}
                                        </View>
                                      </>
                                    )}
                                  </View>
                                </LinearGradient>
                              </TouchableOpacity>
                            )}
                          </View>
                        );
                      })}
                    </>
                  </View>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 15) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.no_proposal_txt[config.language]}
                    </Text>
                  </View>
                )}
              </>
            )}

            {this.state.tabId == 1 && (
              <>
                {this.state.proposal_by_me.length > 0 ? (
                  <View>
                    <>
                      {this.state.proposal_by_me.map(data => {
                        return data.proposal_type == 1 ? (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.9}
                              // onPress={()=>this.props.navigation.navigate('T_ProposalsDetail')}
                              onPress={() =>
                                this.props.navigation.navigate(
                                  'T_ProposalDetailPlayer',
                                  {
                                    proposal_id: data.proposal_id,
                                    project_id: data.project_id,
                                    type: 2,
                                  },
                                )
                              }>
                              <LinearGradient
                                colors={['#E2EDD3', Colors.whiteColor]}
                                start={{x: 0, y: 0}}
                                end={{x: 0, y: 1}}
                                style={{
                                  backgroundColor: Colors.whiteColor,
                                  elevation: Font.elevation,
                                  shadowColor: '#000',
                                  shadowOffset: {width: 0, height: 0},
                                  shadowOpacity: 0.1,
                                  shadowRadius: 5,
                                  paddingVertical: (mobileH * 2) / 100,
                                  width: (mobileW * 90) / 100,
                                  alignSelf: 'center',
                                  //paddingBottom: mobileH * 2.5 / 100,
                                  marginTop: (mobileW * 2) / 100,
                                  borderWidth: 1,
                                  borderColor: Colors.lightGreen1,
                                  borderRadius: (mobileW * 1.5) / 100,
                                }}>
                                {/*  */}
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 60) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.7) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Greentxt,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}>
                                      {data.position_name}
                                    </Text>
                                  </View>
                                  <View
                                    style={{
                                      width: (mobileW * 20) / 100,
                                      flexDirection: 'row',
                                      marginTop: (mobileW * 1) / 100,
                                    }}>
                                    <View
                                      style={{
                                        width: (mobileW * 5) / 100,
                                        marginLeft: (mobileW * 5) / 100,
                                      }}>
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url +
                                            data.player_nationality_image,
                                        }}
                                        style={{
                                          height: (mobileW * 4) / 100,
                                          width: (mobileW * 4) / 100,
                                          marginTop: (mobileW * 1) / 100,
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
                                        {data.player_nationality_name}
                                      </Text>
                                    </View>
                                  </View>
                                </View>
                                {/*  */}
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    marginTop: (mobileW * 1) / 100,
                                  }}>
                                  <Text
                                    numberOfLines={2}
                                    style={{
                                      fontSize: (mobileW * 3) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.Grey1,
                                      marginTop: (mobileH * 0.5) / 100,
                                    }}>
                                    {data.description}
                                  </Text>
                                </View>
                                {/* line */}
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    height: (mobileW * 0.5) / 100,
                                    backgroundColor: Colors.lightGray,
                                    marginTop: (mobileW * 4) / 100,
                                    alignSelf: 'center',
                                  }}></View>
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    flexDirection: 'row',
                                    marginTop: (mobileW * 3) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 15) / 100,
                                      alignSelf: 'center',
                                      alignItems: 'center',
                                    }}>
                                    <Image
                                      source={{
                                        uri: config.img_url + data.player_image,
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
                                      width: (mobileW * 65) / 100,
                                      alignSelf: 'center',
                                      flexDirection: 'row',
                                    }}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        //marginTop: mobileH * 0.5 / 100
                                      }}>
                                      {data.player_name}, {data.player_age}
                                    </Text>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 3) / 100,
                                      alignSelf: 'center',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}>
                                    {data.proposal_status == 9 ? (
                                      <View
                                        style={{
                                          marginTop: (mobileH * 0.5) / 100,
                                          borderRadius: (mobileW * 5) / 100,
                                          width: (mobileW * 1.5) / 100,
                                          height: (mobileW * 1.5) / 100,
                                          backgroundColor: Colors.ButtonGreen,
                                        }}></View>
                                    ) : (
                                      <Image
                                        resizeMode="contain"
                                        style={{
                                          width: (mobileW * 1.5) / 100,
                                          height: (mobileW * 1.5) / 100,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}
                                        source={localimag.groupColor1}></Image>
                                    )}
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 60) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    {data.proposal_status == 0 ? (
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontBold,
                                          color: Colors.DrakPink,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {Lang_chg.Pending[config.language]}
                                      </Text>
                                    ) : data.proposal_status == 9 ? (
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontBold,
                                          color: Colors.Greentxt1,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {
                                          Lang_chg.selecetd_player_txt[
                                            config.language
                                          ]
                                        }
                                      </Text>
                                    ) : data.proposal_status == 7 ? (
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontBold,
                                          color: Colors.DrakPink,
                                          marginTop: (mobileH * 0.5) / 100,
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
                                        }}>
                                        {
                                          Lang_chg.you_have_received_a[
                                            config.language
                                          ]
                                        }
                                      </Text>
                                    )}
                                  </View>
                                  {data.proposal_status > 0 && (
                                    <TouchableOpacity
                                      style={{
                                        width: (mobileW * 20) / 100,
                                        marginTop: (mobileW * 1) / 100,
                                      }}
                                      // onPress={() => this.props.navigation.navigate('T_ProposalByMeDetail',)}
                                      onPress={() =>
                                        this.props.navigation.navigate(
                                          'T_ProposalDetailPlayer',
                                          {
                                            proposal_id: data.proposal_id,
                                            project_id: data.project_id,
                                            type: 2,
                                          },
                                        )
                                      }
                                      activeOpacity={0.7}>
                                      <LinearGradient
                                        style={{
                                          marginLeft: (mobileW * 2) / 100,
                                          paddingHorizontal:
                                            (mobileW * 5) / 100,
                                          paddingVertical:
                                            (mobileH * 0.8) / 100,
                                          alignSelf: 'center',
                                          justifyContent: 'center',
                                          alignItems: 'center',
                                          borderRadius: (mobileW * 8) / 100,
                                          width: (mobileW * 18) / 100,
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
                                          {'View'}
                                        </Text>
                                      </LinearGradient>
                                    </TouchableOpacity>
                                  )}
                                </View>
                              </LinearGradient>
                            </TouchableOpacity>
                          </View>
                        ) : (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.9}
                              // onPress={()=>this.props.navigation.navigate('T_ProposalByClubsDetails',{'open_profile_id':data.open_profile_id})}
                              onPress={() =>
                                this.props.navigation.navigate(
                                  'T_ClubProfileDetail',
                                  {open_profile_id: data.open_profile_id},
                                )
                              }>
                              <LinearGradient
                                colors={['#E2EDD3', Colors.whiteColor]}
                                start={{x: 0, y: 0}}
                                end={{x: 0, y: 1}}
                                style={{
                                  backgroundColor: Colors.whiteColor,
                                  elevation: Font.elevation,
                                  shadowColor: '#000',
                                  shadowOffset: {width: 0, height: 0},
                                  shadowOpacity: 0.1,
                                  shadowRadius: 5,
                                  paddingVertical: (mobileH * 2) / 100,
                                  width: (mobileW * 90) / 100,
                                  alignSelf: 'center',
                                  marginTop: (mobileW * 2) / 100,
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
                                      width: (mobileW * 12) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <Image
                                      source={{
                                        uri: config.img_url + data.player_image,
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
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                      }}>
                                      {data.player_name}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.theme_color,
                                      }}>
                                      {data.player_position_name}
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
                                        marginLeft: (mobileW * 5) / 100,
                                      }}>
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url +
                                            data.player_nationality_image,
                                        }}
                                        style={{
                                          height: (mobileW * 4) / 100,
                                          width: (mobileW * 4) / 100,
                                          marginTop: (mobileW * 1) / 100,
                                        }}></Image>
                                    </View>
                                    <View style={{width: (mobileW * 15) / 100}}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.8) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {data.player_nationality_name}
                                      </Text>
                                    </View>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    marginTop: (mobileW * 3) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 12) / 100,
                                    }}></View>
                                  <View style={{width: (mobileW * 30) / 100}}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                      }}>
                                      {Lang_chg.TransferPrice[config.language]}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      $ {data.open_transfer_price}
                                    </Text>
                                  </View>
                                  <View style={{width: (mobileW * 50) / 100}}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                      }}>
                                      {
                                        Lang_chg.TransferPercentage[
                                          config.language
                                        ]
                                      }
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      {data.open_transfer_percentage}%
                                    </Text>
                                  </View>
                                </View>

                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    height: 1,
                                    backgroundColor: Colors.lightGray,
                                    marginTop: (mobileW * 4) / 100,
                                    alignSelf: 'center',
                                  }}></View>

                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    marginTop: (mobileH * 1) / 100,
                                    flexDirection: 'row',
                                  }}>
                                  <View style={{width: (mobileW * 12) / 100}}>
                                    <Image
                                      style={{
                                        width: (mobileW * 8) / 100,
                                        height: (mobileW * 8) / 100,
                                        borderRadius: (mobileW * 4) / 100,
                                      }}
                                      source={{
                                        uri:
                                          config.img_url +
                                          data.club_request_image,
                                      }}></Image>
                                  </View>
                                  <View style={{justifyContent: 'center'}}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                      }}>
                                      {data.club_request_name}
                                    </Text>
                                  </View>
                                </View>
                              </LinearGradient>
                            </TouchableOpacity>
                          </View>
                        );
                      })}
                    </>
                  </View>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 15) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.no_proposal_txt[config.language]}
                    </Text>
                  </View>
                )}
              </>
            )}
            {/* {this.state.tabId==2 && */}
            {this.state.tabId == 2 && (
              <>
                {this.state.proposal_by_R.length > 0 ? (
                  <View>
                    <>
                      {this.state.proposal_by_R.map(data => {
                        consolepro.consolelog('data', data);
                        return (
                          <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() =>
                              this.props.navigation.navigate(
                                'T_ProposalByRecruitersDetail',
                                {project_id: data.project_id},
                              )
                            }
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <LinearGradient
                              colors={['#E2EDD3', Colors.whiteColor]}
                              start={{x: 0, y: 0}}
                              end={{x: 0, y: 1}}
                              style={{
                                backgroundColor: Colors.whiteColor,
                                elevation: Font.elevation,
                                shadowColor: '#000',
                                shadowOffset: {width: 0, height: 0},
                                shadowOpacity: 0.1,
                                shadowRadius: 5,
                                paddingVertical: (mobileH * 2) / 100,
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                                //paddingBottom: mobileH * 2.5 / 100,
                                marginTop: (mobileW * 2) / 100,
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
                                    width: (mobileW * 12) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url + data.recruiter_image,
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
                                    width: (mobileW * 70) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3.5) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      //marginTop: mobileH * 0.5 / 100
                                    }}>
                                    {data.recruiter_name}
                                  </Text>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.5) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      //marginTop: mobileH * 0.5 / 100
                                    }}>
                                    {Lang_chg.Recruiter[config.language]}
                                  </Text>
                                </View>
                              </View>
                              {/*  */}
                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  alignSelf: 'center',
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.5) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.theme_color,
                                    marginTop: (mobileH * 1) / 100,
                                  }}>
                                  {data.position_name}
                                </Text>
                              </View>

                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  alignSelf: 'center',
                                  flexDirection: 'row',
                                  marginTop: (mobileW * 1) / 100,
                                }}>
                                <Text
                                  numberOfLines={2}
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontMedium,
                                    color: Colors.Grey1,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  {data.project_description}
                                </Text>
                              </View>

                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  height: 1,
                                  backgroundColor: Colors.lightGray,
                                  marginTop: (mobileW * 4) / 100,
                                  alignSelf: 'center',
                                }}></View>
                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  alignSelf: 'center',
                                  flexDirection: 'row',
                                  marginTop: (mobileW * 4) / 100,
                                }}>
                                <View
                                  style={{
                                    width: (mobileW * 50) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  {data.player_image != 'NA' && (
                                    <FlatList
                                      data={data.player_image}
                                      horizontal={true}
                                      showsHorizontalScrollIndicator={false}
                                      contentContainerStyle={{
                                        paddingRight: (mobileW * 4) / 100,
                                      }}
                                      renderItem={({item, index}) => (
                                        <View style={{}}>
                                          <View
                                            style={{
                                              flexDirection: 'row',
                                              alignSelf: 'center',
                                              alignItems: 'center',
                                              width: (mobileW * 5) / 100,
                                            }}>
                                            {index > 3 ? (
                                              <ImageBackground
                                                imageStyle={{
                                                  borderRadius:
                                                    (mobileW * 4) / 100,
                                                  backgroundColor:
                                                    Colors.black_color,
                                                  opacity: 0.5,
                                                }}
                                                style={{
                                                  width: (mobileW * 8) / 100,
                                                  height: (mobileW * 8) / 100,
                                                }}
                                                source={
                                                  item.player_image != null
                                                    ? {
                                                        uri:
                                                          config.img_url +
                                                          item.player_image,
                                                      }
                                                    : localimag.userplaceholder
                                                }>
                                                <Text
                                                  style={{
                                                    fontFamily: Font.FontMedium,
                                                    fontSize:
                                                      (mobileW * 4.5) / 100,
                                                    color: Colors.whiteColor,
                                                    textAlign: 'center',
                                                    marginTop:
                                                      (mobileW * 1) / 100,
                                                  }}>
                                                  +{data.count}
                                                </Text>
                                              </ImageBackground>
                                            ) : (
                                              <Image
                                                style={{
                                                  width: (mobileW * 8) / 100,
                                                  height: (mobileW * 8) / 100,
                                                  borderRadius:
                                                    (mobileW * 4) / 100,
                                                }}
                                                source={
                                                  item.player_image != null
                                                    ? {
                                                        uri:
                                                          config.img_url +
                                                          item.player_image,
                                                      }
                                                    : localimag.userplaceholder
                                                }></Image>
                                            )}
                                          </View>
                                        </View>
                                      )}
                                    />
                                  )}
                                </View>
                                <TouchableOpacity
                                  style={{
                                    width: (mobileW * 30) / 100,
                                    marginTop: (mobileW * 1) / 100,
                                  }}
                                  //onPress={() => this.props.navigation.navigate('ProposalsDetails')}
                                  activeOpacity={0.7}>
                                  <LinearGradient
                                    style={{
                                      paddingVertical: (mobileH * 0.8) / 100,
                                      alignSelf: 'flex-end',
                                      //justifyContent:'flex-end',
                                      //alignItems: 'center',
                                      borderRadius: (mobileW * 8) / 100,
                                      width: (mobileW * 28) / 100,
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
                                      {Lang_chg.viewProfiles[config.language]}
                                    </Text>
                                  </LinearGradient>
                                </TouchableOpacity>
                              </View>
                            </LinearGradient>
                          </TouchableOpacity>
                        );
                      })}
                    </>
                  </View>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 15) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.no_proposal_txt[config.language]}
                    </Text>
                  </View>
                )}
              </>
            )}
            {this.state.tabId == 3 && (
              <>
                {this.state.proposal_by_club.length > 0 ? (
                  <View>
                    <>
                      {this.state.proposal_by_club.map(data => {
                        consolepro.consolelog('data', data);
                        return (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.9}
                              onPress={() =>
                                this.props.navigation.navigate(
                                  'T_ProposalByClubsDetails',
                                  {open_profile_id: data.open_profile_id},
                                )
                              }>
                              <LinearGradient
                                colors={['#E2EDD3', Colors.whiteColor]}
                                start={{x: 0, y: 0}}
                                end={{x: 0, y: 1}}
                                style={{
                                  backgroundColor: Colors.whiteColor,
                                  elevation: Font.elevation,
                                  shadowColor: '#000',
                                  shadowOffset: {width: 0, height: 0},
                                  shadowOpacity: 0.1,
                                  shadowRadius: 5,
                                  paddingVertical: (mobileH * 2) / 100,
                                  width: (mobileW * 90) / 100,
                                  alignSelf: 'center',

                                  marginTop: (mobileW * 2) / 100,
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
                                      width: (mobileW * 12) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <Image
                                      source={{
                                        uri: config.img_url + data.player_image,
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
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        //marginTop: mobileH * 0.5 / 100
                                      }}>
                                      {data.player_name}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.theme_color,
                                        //marginTop: mobileH * 0.5 / 100
                                      }}>
                                      {data.player_position_name}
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
                                        marginLeft: (mobileW * 5) / 100,
                                      }}>
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url +
                                            data.player_nationality_image,
                                        }}
                                        style={{
                                          height: (mobileW * 4) / 100,
                                          width: (mobileW * 4) / 100,
                                          marginTop: (mobileW * 1) / 100,
                                        }}></Image>
                                    </View>
                                    <View style={{width: (mobileW * 15) / 100}}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.8) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {data.player_nationality_name}
                                      </Text>
                                    </View>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    marginTop: (mobileW * 3) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 12) / 100,
                                    }}></View>
                                  <View style={{width: (mobileW * 30) / 100}}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                      }}>
                                      {Lang_chg.TransferPrice[config.language]}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      $ {data.open_transfer_price}
                                    </Text>
                                  </View>
                                  <View style={{width: (mobileW * 50) / 100}}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                      }}>
                                      {
                                        Lang_chg.TransferPercentage[
                                          config.language
                                        ]
                                      }
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Grey1,
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      {data.open_transfer_percentage}%
                                    </Text>
                                  </View>
                                </View>

                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    height: 1,
                                    backgroundColor: Colors.lightGray,
                                    marginTop: (mobileW * 4) / 100,
                                    alignSelf: 'center',
                                  }}></View>
                                <View
                                  style={{
                                    width: (mobileW * 80) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    marginTop: (mobileW * 4) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 50) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <FlatList
                                      data={data.club_request_image}
                                      horizontal={true}
                                      showsHorizontalScrollIndicator={false}
                                      contentContainerStyle={{
                                        paddingRight: (mobileW * 4) / 100,
                                      }}
                                      renderItem={({item, index}) => (
                                        <View style={{}}>
                                          {/* -----------Images---------- */}
                                          <View
                                            style={{
                                              flexDirection: 'row',
                                              alignSelf: 'center',
                                              alignItems: 'center',
                                              width: (mobileW * 5) / 100,
                                            }}>
                                            {index == 2 ? (
                                              <View
                                                style={{
                                                  backgroundColor:
                                                    Colors.ButtonYellow,
                                                  width: (mobileW * 8) / 100,
                                                  height: (mobileW * 8) / 100,
                                                  borderRadius:
                                                    (mobileW * 4) / 100,
                                                }}>
                                                <Text
                                                  style={{
                                                    fontFamily: Font.FontMedium,
                                                    fontSize:
                                                      (mobileW * 4) / 100,
                                                    color: Colors.whiteColor,
                                                    textAlign: 'center',
                                                    marginTop:
                                                      (mobileW * 1) / 100,
                                                  }}>
                                                  +2
                                                </Text>
                                              </View>
                                            ) : (
                                              <Image
                                                style={{
                                                  width: (mobileW * 8) / 100,
                                                  height: (mobileW * 8) / 100,
                                                  borderRadius:
                                                    (mobileW * 4) / 100,
                                                }}
                                                source={{
                                                  uri:
                                                    config.img_url +
                                                    item.club_image,
                                                }}></Image>
                                            )}
                                            {/* ----------------- */}
                                          </View>
                                        </View>
                                      )}
                                    />
                                  </View>
                                  <TouchableOpacity
                                    style={{
                                      width: (mobileW * 30) / 100,
                                      marginTop: (mobileW * 1) / 100,
                                    }}
                                    onPress={() =>
                                      this.props.navigation.navigate(
                                        'T_ProposalByClubsDetails',
                                        {
                                          open_profile_id: data.open_profile_id,
                                        },
                                      )
                                    }
                                    activeOpacity={0.7}>
                                    <LinearGradient
                                      style={{
                                        paddingVertical: (mobileH * 0.8) / 100,
                                        alignSelf: 'flex-end',
                                        //justifyContent:'flex-end',
                                        //alignItems: 'center',
                                        borderRadius: (mobileW * 8) / 100,
                                        width: (mobileW * 28) / 100,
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
                                        {Lang_chg.viewRequests[config.language]}
                                      </Text>
                                    </LinearGradient>
                                  </TouchableOpacity>
                                </View>
                              </LinearGradient>
                            </TouchableOpacity>
                          </View>
                        );
                      })}
                    </>
                  </View>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 15) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.no_proposal_txt[config.language]}
                    </Text>
                  </View>
                )}
              </>
            )}
          </ScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}

        <FooterTeam
          activepage="T_proposals"
          usertype={1}
          footerpage={[
            {
              fname: 'Home',
              name: 'TeamHome',
              image: localimag.homeinactive_icon,
              activeimage: localimag.homeactive_icon,
            },
            {
              fname: 'Players',
              name: 'T_Players',
              image: localimag.profileinactive_icon,
              activeimage: localimag.profileactive_icon,
            },
            {
              fname: 'Recruiters',
              name: 'TeamRecruiters',
              image: localimag.Recruitersinactive_icon,
              activeimage: localimag.Recruitersactive_icon,
            },
            {
              fname: 'Clubs',
              name: 'T_clubs',
              image: localimag.clubinactive_icon,
              activeimage: localimag.clubactive_icon,
            },
            {
              fname: 'Proposal',
              name: 'T_proposals',
              image: localimag.proposalinactive_icon,
              activeimage: localimag.propasolactive_icon,
            },
          ]}
          navigation={this.props.navigation}
          imagestyle1={{
            width: (mobileW * 5) / 100,
            height: (mobileW * 5) / 100,
            backgroundColor: Colors.whiteColor,
            countcolor: 'red',
            countbackground: 'red',
          }}
          count_inbox={true}
        />
      </View>
    );
  }
}

export default T_proposals;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: 'red',
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.1) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    backgroundColor: 'red',
  },
  justifyContentStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    alignItems: 'center',
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: Font.elevation,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 44) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: 'center',
  },
  Nametxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
    width: (mobileW * 12) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
    textAlign: 'center',
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: Font.elevation,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: 'center',
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: 'center',
    shadowColor: '#000000',
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: Font.elevation,
  },
  realestateImage: {
    width: (mobileW * 92) / 100,
    height: (mobileW * 36) / 100,
    borderTopLeftRadius: (mobileW * 3) / 100,
    borderTopRightRadius: (mobileW * 3) / 100,
  },
  SaleViewProperty: {
    width: (mobileW * 43) / 100,
    height: (mobileW * 16) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    borderWidth: (mobileW * 0.1) / 100,
    borderColor: Colors.black,
  },
  SaleViewProperty1: {
    flexDirection: 'row',
    width: (mobileW * 29) / 100,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: (mobileH * 1.5) / 100,
  },
  estatehomeImage: {
    width: (mobileW * 6.5) / 100,
    height: (mobileW * 6.5) / 100,
  },
  KoloMuanitxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    paddingTop: (mobileH * 0.8) / 100,
  },
  KoloMuanitxt1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
    paddingTop: (mobileH * 0.8) / 100,
  },
  Bayerntxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    paddingLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallImage: {
    height: (mobileW * 2) / 100,
    width: (mobileW * 2) / 100,
  },
  residentalSmalltxt: {
    fontSize: (mobileW * 2.7) / 100,
    color: Colors.grey,
    fontFamily: Font.Fontregular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: (mobileW * 3) / 100,
  },
});
