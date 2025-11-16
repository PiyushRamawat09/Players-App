import {
  Text,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
  PermissionsAndroid,
  StyleSheet,
  FlatList,
  Image,
  ImageBackground,
  BackHandler,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from 'react-native';
import React, {Component} from 'react';
import {PERMISSIONS, RESULTS, requestMultiple} from 'react-native-permissions';
import {
  HMSSDK,
  HMSUpdateListenerActions,
  HMSVideoViewMode,
  HMSConfig,
} from '@100mslive/react-native-hms';
import {
  mobileH,
  mobileW,
  notification,
  localimag,
  Lang_chg,
  config,
  Font,
  Colors,
  consolepro,
  msgProvider,
  msgText,
  apifuntion,
  localStorage,
  msgTitle,
} from '../Provider/utilslib/Utils';
import {BallIndicator} from 'react-native-indicators';
import CountDown from 'react-native-countdown-component';
import {min} from 'react-native-reanimated';
import Sound from 'react-native-sound';
import {Stopwatch, Timer} from 'react-native-stopwatch-timer';
import {colors} from 'react-native-elements';
const windowHeight = Dimensions.get('window').height;
const windowWidth = Dimensions.get('window').width;

global.hmsInstance = '';
global.HmsView = '';
global.count = 0;
global.timeInMilSec = '';
global.timeInMin = '';
export default class T_VideoCall extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  mySound;
  constructor(props) {
    super(props);
    this.state = {
      localTrackId: '',
      remotePeers: 'NA',
      modal_audioplay: false,
      other_user_id: this.props.route.params.other_user_id,
      proposal_id: this.props.route.params.proposal_id,
      type: 0,
      club_id: 0,
      profile_pic: 'NA',
      status: this.props.route.params.status,
      token: this.props.route.params.token,
      room_id: this.props.route.params.room_id,
      video_call_id: this.props.route.params.video_call_id,
      mute_btn: false,
      showbtn: true,
      hour: 0,
      min: 0,
      sec: 0,
      count: 0,
      show_call_duaration: false,

      // -------------stopwatch------------
      timerStart: false,
      stopwatchStart: false,
      totalDuration: 90000,
      timerReset: false,
      stopwatchReset: false,
      connect_status: 0,
      time: '',
      timeInmilsec: '',
      count: 0,
      callDuration: 0,
      no_of_min: 0,
    };
    // -----------stop watch-----------
    this.toggleTimer = this.toggleTimer.bind(this);
    this.resetTimer = this.resetTimer.bind(this);
    this.toggleStopwatch = this.toggleStopwatch.bind(this);
    this.resetStopwatch = this.resetStopwatch.bind(this);
    // -----------stop watch-----------

    ring_sound_status = 0;
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  async componentDidMount() {
    consolepro.consolelog('proposal_id', this.state.proposal_id);
    this.setState({
      type: this.props.route.params.type,
      club_id: this.props.route.params.club_id,
    });

    const {navigation} = this.props;
    this.focusListener = navigation.addListener('focus', () => {
      global.sound_status = 1;
      //this.get_userdetails()
      Sound.setCategory('Playback', true);
      if (this.state.status == 'income') {
        this.setState({modal_audioplay: true});
        this.PlayDanger();
      }
    });

    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );

    // if (this.state.remotePeers == 'NA') {
    //     consolepro.consolelog('Other person not join NA')
    //     setTimeout(()=>{
    //         this.LeaveRoom(1)
    //     },30000)

    // } else if (this.state.remotePeers.length <= 0) {
    //     consolepro.consolelog('Other person not join []')

    //     setTimeout(()=>{
    //         this.LeaveRoom(1)
    //     },30000)

    // }

    hmsInstance = await HMSSDK.build();
    HmsView = hmsInstance.HmsView;

    // instance acquired from build() method
    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_PREVIEW,
      ON_PREVIEW => {
        console.log('14 Preview done', ON_PREVIEW);
      },
    );

    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_ROOM_UPDATE,
      ON_ROOM_UPDATE => {
        var remotePeers = ON_ROOM_UPDATE.remotePeers;

        if (remotePeers != undefined) {
          if (remotePeers.length <= 0) {
            this.setState({remotePeers: 'NA'});
          }
        }
        setTimeout(() => {
          this.getLocalpeer();
        }, 500);
        // console.log('remotePeers35', remotePeers)
        // this.setState({ remotePeers: remotePeers })
      },
    );

    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_ERROR,
      ON_ERROR => {
        console.log('20 Error done', ON_ERROR);
      },
    );

  
    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_PEER_UPDATE,
      onPeerListener => {
        setTimeout(() => {
          this.getLocalpeer();
        }, 2000);

        var remotePeers = onPeerListener.remotePeers;

        // this.setState({remotePeers: remotePeers});
      },
    );

    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_REMOVED_FROM_ROOM,
      ON_REMOVED_FROM_ROOM => {
        var roomEnded = ON_REMOVED_FROM_ROOM.roomEnded;

        if (roomEnded == true) {
          this.LeaveRoom();
        }
      },
    );

    hmsInstance.addEventListener(
      HMSUpdateListenerActions.ON_TRACK_UPDATE,
      onTrackListener => {
        setTimeout(() => {
          this.getLocalpeer();
        }, 500);
      },
    );

    hmsInstance.addEventListener(HMSUpdateListenerActions.ON_JOIN, ON_JOIN => {
      setTimeout(() => {
        this.getLocalpeer();
      }, 500);
    });
    // this.LeaveRoom()
    if (this.state.status == 'outcome') {
      setTimeout(() => {
        this.joinRoom(this.state.room_id, this.state.token);
      }, 500);
    }
  }

  async componentWillUnmount() {
    consolepro.consolelog('I am in componentWillUnmount to remove listner');
    await hmsInstance.removeAllListeners();
  }

  // --------------------stop watch----------------
  toggleTimer() {
    this.setState({timerStart: !this.state.timerStart, timerReset: false});
  }

  resetTimer() {
    this.setState({timerStart: false, timerReset: true});
  }

  toggleStopwatch() {
    // console.log()
    this.setState({
      stopwatchStart: !this.state.stopwatchStart,
      stopwatchReset: false,
    });
  }

  resetStopwatch() {
    this.setState({stopwatchStart: false, stopwatchReset: true});
  }

  getFormattedTime(time) {
    // console.log(time)
    // getTime={(time)=>{console.log(time).this.setState({time:time})}}
    // this.setState({time:time}) ;
    this.time = time;
    timeInMin = time;
  }

  getTimeInMilsec(time) {
    //console.log(' in milisec',time)
    // getTime={(time)=>{console.log(time).this.setState({time:time})}}
    // this.setState({time:time}) ;
    this.timeInmilsec = time;
    timeInMilSec = time;
  }

  // --------------------stop watch----------------
  PlayDanger = () => {
    consolepro.consolelog('Iam play danger');
    this.mySound = new Sound(
      require('../Icons/sounds/src_icons_sounds_hangouts_video_call.mp3'),
      (error, _sound) => {
        consolepro.consolelog('Iam play danger');
        if (error) {
          consolepro.consolelog('error');

          // alert('error' + error.message);
          this.setState({loading: false});
          // alert(JSON.stringify(error));
          return;
        } else {
          consolepro.consolelog('Danger play');
          this.mySound.play(() => {
            consolepro.consolelog('Danger');
          });
          this.setState({loading: false});
          this.myInterval = setInterval(() => {
            consolepro.consolelog('ring_sound_status', ring_sound_status);

            this.mySound.play(() => {
              consolepro.consolelog('Danger');
            });

            if (ring_sound_status == 1) {
              clearInterval(this.myInterval);
              this.mySound.stop(() => {
                consolepro.consolelog('I am stop');
              });
            }
          }, 5000);
        }
      },
    );
  };

  handleBackPress = () => {
    global.sound_status = 0;
    // this.props.navigation.navigate('Blink_the_feed',{feed_id:0})
    return true;
  };
  //-----for get local peer details-------//
  getLocalpeer = async () => {
    var localPeer = await hmsInstance.getLocalPeer();
    var remotePeers = await hmsInstance.getRemotePeers();
    console.log('localPeer', localPeer);
    var localTrackId = localPeer.videoTrack.trackId;

    if (remotePeers.length > 0) {
      console.log('remotePeersapp36', remotePeers);
      this.setState({remotePeers: remotePeers});
      this.setState({stopwatchStart: true, stopwatchReset: false});

      // this.setState({show_call_duaration:true,hour:0,min:0,sec:0,count:0,})
    }
    // if (config.device_type == 'ios') {
    this.setState({
      localTrackId: localTrackId,
    });
    // }
  };

  get_userdetails = async () => {
    let result = await localStorage.getItemObject('user_arr');
    if (result != null) {
      var user_id = result.user_id;
    } else {
      user_id = 0;
    }

    let url =
      config.baseURL + 'get_video_user.php?user_id=' + this.state.other_user_id;
    //let url = config.baseURL + "provider_video_call_detail.php?user_id="+user_id +'&other_user_id='+this.state.other_user_id;
    console.log('Line 354', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        this.setState({getdata: true});
        var item = obj.user_card_arr;
        if (obj.success == 'true') {
          this.setState({profile_pic: item.image});
        } else {
          if (
            obj.active_status == '0' ||
            obj.msg[config.language] == msgTitle.usernotexit[config.language]
          ) {
            config.checkUserDeactivate(this.props.navigation);
          } else {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
          }
          return false;
        }
      })
      .catch(err => {
        this.setState({getdata: true});
        consolepro.consolelog('err', err);
      });
  };

  joinRoom = async (room_id, token) => {
    this.setState({modal_audioplay: false});
    clearInterval(this.myInterval);
    var user_arr = await localStorage.getItemObject('user_arr');
    var user_id = user_arr.user_id;
    var user_name = user_arr.name;
    var userID = user_id;
    var authToken = token;
    var roomID = room_id;
    var username = user_name;

    if (config.device_type == 'android') {
      requestMultiple([
        PERMISSIONS.ANDROID.CAMERA,
        PERMISSIONS.ANDROID.RECORD_AUDIO,
      ]).then(results => {
        if (
          results['android.permission.CAMERA'] === RESULTS.GRANTED &&
          results['android.permission.RECORD_AUDIO'] === RESULTS.GRANTED
        ) {
          var HmsConfig = new HMSConfig({
            authToken,
            username,
            userID,
            roomID,
          });
          hmsInstance.join(HmsConfig); // to start preview
          // or
          //hmsInstance.join(HmsConfig);
        }
      });
    } else {
      var HmsConfig = new HMSConfig({authToken, username, userID, roomID});
      hmsInstance.join(HmsConfig); // to start preview
    }
  };

  Reject_call = async () => {
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);

    this.setState({stopwatchStart: false, stopwatchReset: false});
    consolepro.consolelog('timeInMilSec', timeInMilSec);
    consolepro.consolelog('timeInMilSec', parseInt(timeInMilSec / 1000, 10));
    consolepro.consolelog('timeInMin', timeInMin);
    let no_of_minute = parseInt(timeInMilSec / 1000, 10);
    consolepro.consolelog('no_of_minute', no_of_minute);
    let no_of_minute_send = 0;
    let callDuration = timeInMin;

    if (no_of_minute <= 59 && no_of_minute > 0) {
      no_of_minute_send = 1;
    } else {
      no_of_minute_send = no_of_minute;
    }
    consolepro.consolelog('no_of_minute_send', no_of_minute_send);
    this.setState({callDuration: callDuration, no_of_min: no_of_minute_send});

    var user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details1234', user_details);
    clearInterval(this.myInterval);
    var user_id = user_details.user_id;
    // ----------------- Make Url For Particular API ----------------
    let url = config.baseURL + 'video_end_call.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('video_call_id', this.state.video_call_id);
    // data.append('proposal_id', this.state.proposal_id)
    data.append('call_duration', no_of_minute_send);

    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    //----------- Call Get API OR POST To Send Your Request -------------
    apifuntion
      .postApi(url, data, 1)
      .then(obj => {
        consolepro.consolelog('obj', obj);
        if (obj.success == 'true') {
          this.setState({modal_audioplay: false});
          consolepro.consolelog('response of video call start', obj);

          global.sound_status = 0;
          this.setState({modal_audioplay: false});

          if (this.state.status == 'outcome') {
            this.LeaveRoom();
          } else {
            this.mySound.stop(() => {
              consolepro.consolelog('I am stop');
            });
            clearInterval(this.myInterval);
            hmsInstance.removeAllListeners();

            if (result != null) {
              var user_type = result.user_type;
            }
            if (user_type == 1) {
              this.props.navigation.navigate('PlayerHome');
            }
            if (user_type == 2) {
              this.props.navigation.navigate('TeamHome');
            }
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

  LeaveRoom = async () => {
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);
    await hmsInstance
      .endRoom('Some reason to end room', false)
      .then(d => {
        console.log('endRoom', d);
        global.sound_status = 0;
        this.setState({modal_audioplay: false});
      })
      .catch(e => console.log('Leave Error: ', e));
    await hmsInstance
      .leave()
      .then(d => {
        console.log('Leave Success: ', d), this.setState({localTrackId: ''});
        this.setState({remotePeers: 'NA'});
        global.sound_status = 0;
        this.setState({modal_audioplay: false});
        hmsInstance.removeAllListeners();

        if (result != null) {
          var user_type = result.user_type;
        }
        if (user_type == 1) {
          this.props.navigation.navigate('PlayerHome');
        }
        if (user_type == 2) {
          this.props.navigation.navigate('TeamHome');
        }
      })
      .catch(e => console.log('Leave Error: ', e));
  };

  switchCamera = async () => {
    consolepro.consolelog('switch');
    if (this.state.localTrackId != '') {
      consolepro.consolelog('switchCamera');
      // if (config.device_type == 'android') {
      // await hmsInstance.localPeer.localVideoTrack().switchCamera();
      // } else {
      var hms = await hmsInstance.getLocalPeer();
      hms.localVideo.switchCamera();
      // }
    }
  };

  Mute_btn = async status => {
    consolepro.consolelog('mute');
    if (this.state.localTrackId != '') {
      {
        var hms = await hmsInstance.getLocalPeer();
        var audioMuted = hms.audioTrack?.isMute();
        // Toggling Local Audio, audio will be unmuted
        hms.localAudioTrack().setMute(!audioMuted);
        //  hms.localAudioTrack().setMute(true)
        console.log('421', hms);
      }
    }
  };

  render() {
    return (
      <View style={{flex: 1, backgroundColor: Colors.black_color}}>
        <SafeAreaView style={{backgroundColor: Colors.black_color}} />
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modal_audioplay}
          //   onRequestClose={() => {
          //     this.setState({ modal_audioplay: false })
          //   }}
        >
          <TouchableOpacity
            style={[styles.container, {backgroundColor: '#DEE9FF'}]}
            activeOpacity={1}
            onPress={() => {}}>
            <SafeAreaView style={{flex: 0, backgroundColor: Colors.bg_color}} />
            <View style={{flex: 1, backgroundColor: '#000'}}>
              <Image
                source={
                  this.state.profile_pic != 'NA'
                    ? {uri: config.image_url_aws + this.state.profile_pic}
                    : require('../Icons/userplaceholder.png')
                }
                style={{
                  backgroundColor: '#5499E8',
                  borderRadius: (mobileW * 25) / 100,
                  //   alignItems:'center',
                  alignSelf: 'center',
                  marginTop: (mobileW * 25) / 100,
                  // justifyContent:'center',
                  height: (mobileW * 50) / 100,
                  width: (mobileW * 50) / 100,
                }}></Image>

              <View
                style={{
                  flexDirection: 'row',
                  width: '50%',
                  position: 'absolute',
                  bottom: 40,
                  justifyContent: 'space-between',
                  alignSelf: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    this.joinRoom(this.state.room_id, this.state.token);
                    this.mySound.stop(() => {
                      consolepro.consolelog('I am stop');
                    });
                  }}>
                  <Image
                    source={require('../Icons/greencallicon.png')}
                    style={{
                      width: 50,
                      height: 50,
                      resizeMode: 'contain',
                      alignSelf: 'center',
                    }}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    this.Reject_call();
                  }}>
                  <Image
                    source={require('../Icons/call-icon-08.png')}
                    style={{
                      width: 50,
                      height: 50,
                      resizeMode: 'contain',
                      alignSelf: 'center',
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
        <View
          style={{
            height: (mobileH * 2) / 100,
            justifyContent: 'center',
            paddingHorizontal: (mobileW * 2) / 100,
            width: mobileW,
            backgroundColor: Colors.black_color,
          }}></View>
        <View
          style={{
            height: (mobileH * 45) / 100,
            justifyContent: 'center',
            backgroundColor: Colors.black_color,
          }}>
          {this.state.remotePeers != 'NA' && (
            <FlatList
              contentContainerStyle={{}}
              data={this.state.remotePeers}
              showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => (
                <View style={{}}>
                  {item.videoTrack.trackId != undefined && (
                    <HmsView
                      style={{
                        height: (mobileH * 50) / 100,
                        width: mobileW,
                      }}
                      setZOrderMediaOverlay={true}
                      key={'' + item.videoTrack.trackId + ''}
                      trackId={'' + item.videoTrack.trackId + ''}
                      mirror={true}
                      scaleType={HMSVideoViewMode.ASPECT_FILL}
                      sink={true}
                    />
                  )}
                </View>
              )}
            />
          )}
          {this.state.remotePeers == 'NA' && (
            <View
              style={{
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <BallIndicator color={Colors.whiteColor} />
            </View>
          )}
        </View>
        <View
          style={{
            height: (mobileH * 45) / 100,
            justifyContent: 'center',
            backgroundColor: Colors.black_color,
          }}>
          {this.state.localTrackId != '' && (
            <HmsView
              style={{
                height: '100%',
                width: '100%',
              }}
              setZOrderMediaOverlay={true}
              key={'' + this.state.localTrackId + ''}
              trackId={'' + this.state.localTrackId + ''}
              mirror={true}
              scaleType={HMSVideoViewMode.ASPECT_FILL}
              sink={true}
            />
          )}
          {this.state.localTrackId == '' && (
            <View
              style={{
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <BallIndicator color={Colors.whiteColor} />
            </View>
          )}
        </View>
        <View style={{position: 'absolute', bottom: 10, width: mobileW}}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: (mobileW * 70) / 100,
              alignSelf: 'center',
              flexDirection: 'row',
            }}>
            <TouchableOpacity
              onPress={() => {
                this.switchCamera();
              }}
              style={{
                height: (mobileH * 7) / 100,
                width: (mobileH * 20) / 100,
                alignSelf: 'center',
                justifyContent: 'center',
              }}>
              <Image
                resizeMode="contain"
                style={{
                  height: (mobileH * 5) / 100,
                  width: (mobileH * 5) / 100,
                  alignSelf: 'flex-end',
                }}
                source={localimag.camera}></Image>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                this.setState({status: 'outcome'});
                setTimeout(() => {
                  this.Reject_call();
                }, 200);
              }}
              style={{
                width: (mobileW * 30) / 100,
                alignSelf: 'center',
                backgroundColor: Colors.gd_clr3,
                justifyContent: 'center',
                paddingVertical: (mobileW * 1) / 100,
                borderRadius: (mobileW * 50) / 100,
              }}>
              <Image
                source={require('../Icons/call-icon-08.png')}
                style={{
                  width: 70,
                  height: 70,
                  resizeMode: 'contain',
                  alignSelf: 'center',
                }}
              />
            </TouchableOpacity>
            <View
              style={{
                height: (mobileH * 7) / 100,
                width: (mobileH * 20) / 100,
                alignSelf: 'center',
                alignItems: 'center',
              }}>
              {this.state.mute_btn == false ? (
                <TouchableOpacity
                  onPress={() => {
                    this.Mute_btn(true), this.setState({mute_btn: true});
                  }}
                  style={{
                    height: (mobileW * 10) / 100,
                    width: (mobileW * 10) / 100,
                    alignSelf: 'flex-start',
                    backgroundColor: Colors.whiteColor,
                    borderRadius: (mobileW * 5) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  <Image
                    resizeMode="contain"
                    style={{
                      height: (mobileH * 3.5) / 100,
                      width: (mobileH * 3.5) / 100,
                    }}
                    source={localimag.unmute_new}></Image>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    this.Mute_btn(false), this.setState({mute_btn: false});
                  }}
                  style={{
                    height: (mobileW * 10) / 100,
                    width: (mobileW * 10) / 100,
                    alignSelf: 'flex-start',
                    backgroundColor: Colors.whiteColor,
                    borderRadius: (mobileW * 5) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  <Image
                    resizeMode="contain"
                    style={{
                      height: (mobileH * 3.5) / 100,
                      width: (mobileH * 3.5) / 100,
                    }}
                    source={localimag.mute}></Image>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
        <View style={{position: 'absolute', top: 10, width: mobileW}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              alignSelf: 'flex-end',
              backgroundColor: Colors.App_color_pink_code,
              marginRight: (mobileW * 2) / 100,
              paddingHorizontal: (mobileW * 2) / 100,
            }}>
            {/* <Text style={{fontSize:mobileW*4/100,color:Colors.whiteColor,fontFamily:Font.FontMedium}}>Call Duration :</Text> */}
            <Stopwatch
              start={this.state.stopwatchStart}
              reset={this.state.stopwatchReset}
              options={options}
              // getTime={(time)=>{console.log(time).this.setState({time:time})}}
              getTime={time => {
                this.getFormattedTime(time);
              }}
              getMsecs={time => {
                this.getTimeInMilsec(time);
              }}
            />
          </View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  iconSize: {
    height: (mobileW * 7.0) / 100,
    width: (mobileW * 7.0) / 100,
    alignSelf: 'center',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  spinnerTextStyle: {
    color: Colors.theme_color,
  },
  icons: {
    width: (windowWidth * 5) / 100,
    height: (windowWidth * 5) / 100,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  button: {
    backgroundColor: Colors.theme_color,
    width: '90%',
    borderRadius: 8,
    paddingVertical: 8.5,
    marginTop: 7,
    marginTop: 10,
    alignSelf: 'center',
    alignItems: 'center',
  },
  TopSignUpTitle: {
    fontFamily: 'Hind-Regular',
    fontWeight: 'bold',
    fontSize: (windowWidth * 5.8) / 100,

    marginTop: (windowHeight * 1.2) / 100,
  },
  login_btnbg1: {
    backgroundColor: Colors.theme_color,
    width: (windowWidth * 85) / 100,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: (windowHeight * 5) / 100,
    paddingTop: (windowWidth * 3) / 100,
    paddingBottom: (windowWidth * 3) / 100,
    flexDirection: 'row',
    marginBottom: (windowHeight * 3) / 100,
  },

  signupPopupotp: {
    paddingVertical: 10,
    borderRadius: 0,
    paddingTop: 10,
    backgroundColor: Colors.whiteColor,
    borderRadius: 15,
    width: '90%',
    paddingBottom: 0,
    textAlign: 'center',
    alignItems: 'center',
  },
  bysigntxt: {
    textAlign: 'center',
    fontSize: (windowWidth * 3.7) / 100,
    fontFamily: 'Hind-Regular',
    color: Colors.black_color,
  },
  login_btnbg: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.theme_color,
    width: (windowWidth * 80) / 100,
    height: (windowHeight * 7) / 100,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 0.5,
    borderColor: 'white',
    marginTop: 40,
    paddingRight: 10,
  },
  logbtntxt: {
    color: '#fff',
    fontSize: (windowWidth * 4.7) / 100,
    fontFamily: 'Hind-Bold',
    letterSpacing: 1,
    marginLeft: (windowWidth * 4) / 100,
  },
  mainimagesview: {
    width: 40,
    height: 40,
    resizeMode: 'cover',
  },
  mediaPlayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: '#00000030',
    justifyContent: 'center',
  },
  mainimages: {
    width: (windowWidth * 8) / 100,
    height: (windowWidth * 8) / 100,
    borderRadius: (windowWidth * 8 * 2) / 100,
    backgroundColor: Colors.black_color,
  },
  ratebox: {
    width: (windowWidth * 80) / 100,
    alignSelf: 'center',
    borderColor: Colors.greyColor,
    borderWidth: 1,

    height: (windowWidth * 25) / 100,
    flexDirection: 'row',
    marginTop: (windowWidth * 4) / 100,
  },
  view1: {
    height: (mobileH * 15) / 100,
    flexDirection: 'row',
    width: (mobileW * 100) / 100,

    alignSelf: 'center',
    justifyContent: 'space-between',
  },
  touch_view: {
    paddingHorizontal: (mobileW * 6) / 100,
    height: (mobileH * 6.5) / 100,
    justifyContent: 'center',
  },
  image_view: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
  },
  text_view: {
    fontFamily: Font.FontBold,
    fontSize: (mobileW * 4) / 100,
    marginLeft: (mobileW * 2.8) / 100,
    color: Colors.theme_color,
    marginRight: (mobileW * 2.8) / 100,
  },

  hearder_icon: {
    width: (mobileW * 5.5) / 100,
    height: (mobileW * 5.5) / 100,
  },
  editview: {
    width: '100%',
    justifyContent: 'center',
    backgroundColor: Colors.whiteColor,
    borderRadius: mobileW * 0.1,
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 0.5) / 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottom_img: {
    alignItems: 'center',
    justifyContent: 'center',
    width: (mobileW * 7) / 100,
    height: (mobileW * 7) / 100,
    transform: [config.textalign == 'left' ? {scaleX: 1} : {scaleX: -1}],
  },
  txteditemail: {
    padding: 0,
    fontSize: (mobileW * 3.8) / 100,
    // width: mobileW * 75 / 100,
    // paddingVertical: mobileW * 2.0 / 100,
    fontFamily: Font.FontBold,
    color: Colors.theme_color,
    textAlign: 'right',
    backgroundColor: '#FFFFFF',
  },
  txteditemail1: {
    padding: 0,
    fontSize: (mobileW * 3.8) / 100,
    // width: mobileW * 75 / 100,
    // paddingVertical: mobileW * 2.0 / 100,
    fontFamily: Font.FontBold,
    color: Colors.theme_color,
    textAlign: config.textRotate,
    backgroundColor: '#FFFFFF',
  },
});

const options = {
  container: {
    //   backgroundColor: '#000',
    paddingVertical: (mobileH * 1) / 100,
    borderRadius: 5,
    paddingHorizontal: (mobileW * 2) / 100,
    //   width: 220,
  },
  text: {
    fontSize: (mobileW * 4) / 100,
    color: '#FFF',
    //   marginLeft: 7,
  },
};
