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
  ActivityIndicator,
} from 'react-native';
import {
  config,
  firebaseprovider,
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
import CountDown from 'react-native-countdown-component';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import LinearGradient from 'react-native-linear-gradient';

class Signup extends Component {
  constructor(props) {
    super(props);

    this.state = {
      mobile: '',
      btn: true,
      email: '',
      password: '',
      securetext1: true,
      securetext2: true,
      password: '',
      confirmpassword: '',

      remember_me: false,
      user_id: '',
      otp: '',
      showbtn: false,
      fullname: '',
      country_code: '91',
      country_code_modal: false,
      social_data: 'NA',
      password_hide: false,
      email_edit: true,
      fullname_edit: true,
      otp_loader: false,

      type: this.props.route.params.type,
      social_data: 'NA',
      password_hide: false,
      email_edit: true,
      fullname_edit: true,
    };
  }
  componentDidMount() {
    const {navigation} = this.props;
    this.focusListener = navigation.addListener('focus', () => {
      this.setProfileData();
      this.getSocialData();
    });
    this.setState({social_data: 'NA'});
    this.setProfileData();
  }
  async getSocialData() {
    consolepro.consolelog('I am in result', result);
    let result = await localStorage.getItemObject('socialdata');

    consolepro.consolelog({result});
    if (result != null) {
      let email = result.social_email;
      let fullname = '';
      let lastName = '';
      let name = '';
      // if(result.social_first_name !='' && result.social_first_name!= null){
      //   fullname = result.social_first_name ;
      // }
      // if(result.social_last_name !='' && result.social_last_name!=null){
      //   lastName = result.social_last_name ;
      // }
      if (result.social_name != '' && result.social_name != null) {
        fullname = result.social_name;
      }

      consolepro.consolelog('social_first_name', fullname);
      consolepro.consolelog('name', name);

      this.setState({social_data: result, password_hide: true});
      if (email != null) {
        this.setState({
          email: email,
          email_edit: false,
          social_data: result,
          password_hide: true,
        });
      }

      this.setState({
        fullname: fullname,
        fullname_edit: false,
        social_data: result,
        password_hide: true,
      });
    }
  }

  //---------set profile while social login---------//
  setProfileData = async () => {
    let result = await localStorage.getItemObject('socialdata');
    consolepro.consolelog({result});
    // consolepro.consolelog('social_first_name',thfullname)

    // this.setState({  social_data: result, password_hide: true })
    if (result != null) {
      let email = result.social_email;
      let fullname = result.social_name;
      if (email != null) {
        this.setState({
          email: email,
          email_edit: false,
          social_data: result,
          password_hide: true,
        });
      }
      if (fullname != null) {
        this.setState({
          fullname: fullname,
          fullname_edit: false,
          social_data: result,
          password_hide: true,
        });
      }
    }
  };

  //---------for password-------------
  eyepress1 = () => {
    if (this.state.securetext1) {
      this.setState({securetext1: false});
    } else {
      this.setState({securetext1: true});
    }
  };

  //-----------------for confirm password-----------------
  eyepress2 = () => {
    if (this.state.securetext2) {
      this.setState({securetext2: false});
    } else {
      this.setState({securetext2: true});
    }
  };

  //-------------for accept terms and conditions---------------
  remember_me = () => {
    if (this.state.remember_me) {
      this.setState({remember_me: false});
    } else {
      this.setState({remember_me: true});
    }
  };

  //------------------signup function--------------
  signup_btn = () => {
    Keyboard.dismiss();
    let {fullname, email, password, confirmpassword, remember_me} = this.state;
    consolepro.consolelog({
      fullname,
      email,
      password,
      confirmpassword,
      remember_me,
    });

    if (fullname.trim().length <= 0) {
      msgProvider.toast(msgText.emptyName[config.language], 'center');
      return false;
    }
    // if (fullname.length <= 2) {
    //     msgProvider.toast(msgText.nameMinLength[config.language], 'center')
    //     return false
    // }
    //======================================email============================
    if (email.trim().length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], 'center');
      return false;
    }
    var emailvalidation = config.emailvalidation;
    if (emailvalidation.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], 'center');
      return false;
    }

    //==================password===================
    if (password.trim().length <= 0) {
      msgProvider.toast(msgText.emptyPassword[config.language], 'center');
      return false;
    }
    if (password.length <= 5) {
      msgProvider.toast(msgText.passwordMinLength[config.language], 'center');
      return false;
    }
    //==================================confirmpassword===================
    if (confirmpassword.length <= 0) {
      msgProvider.toast(
        msgText.emptyConfirmPassword[config.language],
        'center',
      );
      return false;
    }
    if (confirmpassword.length <= 5) {
      msgProvider.toast(msgText.passwordMinLength[config.language], 'center');
      return false;
    }
    if (confirmpassword !== password) {
      msgProvider.toast(msgText.passwordNotMatch[config.language], 'center');
      return false;
    }
    if (remember_me == false) {
      msgProvider.toast(msgText.acceptTerms[config.language], 'center');
      return false;
    }
    let url = config.baseURL + 'signup_user.php';
    var data = new FormData();
    data.append('name', fullname.trim());
    data.append('email', email.trim());
    data.append('password', password);
    data.append('login_type', config.login_type);
    data.append('device_type', config.device_type);
    data.append('player_id', player_id_me1);
    data.append('user_type', this.state.type); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    // return false
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('user_arr', obj);
        if (obj.success == 'true') {
          global.token_key = obj.token;
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;
          var signup_step = user_arr.signup_step;

          var otp = user_arr.otp;
          var otp_verify = user_arr.otp_verify;
          var profile_complete = user_arr.profile_complete;

          localStorage.setItemString('user_id', JSON.stringify(user_id));
          localStorage.setItemObject('user_arr', user_arr);
          localStorage.setItemString('password', this.state.password);
          localStorage.setItemString('email', this.state.email);

          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 1500);

          if (profile_complete == 1 && otp_verify == 1) {
            if (result.type == 1) {
              this.props.navigation.navigate('PlayerHome');
            }
            if (result.type == 2) {
              this.props.navigation.navigate('TeamHome');
            }
            if (result.type == 3) {
              this.props.navigation.navigate('R_Home');
            }
          } else {
            if (otp_verify == 1) {
              if (this.state.type == 1) {
                if (signup_step == 1) {
                  this.props.navigation.navigate('SignupStep1CProfile');
                }
                if (signup_step == 2) {
                  this.props.navigation.navigate('SignupStep2CProfile');
                }
                if (signup_step == 3) {
                  this.props.navigation.navigate('SignupStep3CProfile');
                }
                if (signup_step == 4) {
                  this.props.navigation.navigate('SignupStep4CProfile');
                }
                if (signup_step == 5) {
                  this.props.navigation.navigate('SignupStep5CProfile');
                } else {
                  this.props.navigation.navigate('SignupStep6BuySubscription', {
                    pagenev: 0,
                  });
                }
              } else {
                consolepro.consolelog('I am recruiter');
                this.props.navigation.navigate('R_SignupDetails');
              }
            } else {
              this.props.navigation.navigate('OtpVerification', {
                type: this.state.type,
              });
            }
          }
        } else {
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

  //----------function for social login ----------------//

  _btnSocialDataSubmit = () => {
    Keyboard.dismiss();
    let {fullname, email, remember_me} = this.state;
    consolepro.consolelog({fullname, email, remember_me});

    if (fullname.length <= 0) {
      msgProvider.toast(msgText.emptyName[config.language], 'center');
      return false;
    }

    //======================================email============================
    if (email.length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], 'center');
      return false;
    }
    var emailvalidation = config.emailvalidation;
    if (emailvalidation.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], 'center');
      return false;
    }

    if (remember_me == false) {
      msgProvider.toast(msgText.acceptTerms[config.language], 'center');
      return false;
    }

    let url = config.baseURL + 'signup_user.php';
    var data = new FormData();

    data.append('name', fullname);
    data.append('email', email);
    // data.append('password', password)
    data.append('login_type', this.state.social_data.logintype);
    data.append('device_type', config.device_type);
    data.append('player_id', global.player_id_me1);
    data.append('user_type', this.state.type); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    data.append('social_id', this.state.social_data.social_id);

    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('user_arr', obj);
        // alert(JSON.stringify(obj))
        if (obj.success == 'true') {
          global.token_key = obj.token;
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;
          var user_type = user_arr.user_type;
          var profile_complete = user_arr.profile_complete;
          var otp_verify = user_arr.otp_verify;
          var signup_step = user_arr.signup_step;

          localStorage.setItemString('user_id', JSON.stringify(user_id));
          localStorage.setItemString('user_type', JSON.stringify(user_type));
          localStorage.setItemObject('user_arr', user_arr);
          localStorage.setItemString('email', this.state.email);
          localStorage.removeItem('socialdata');
          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 300);

          if (this.state.type == 1) {
            if (signup_step == 1) {
              this.props.navigation.navigate('SignupStep1CProfile');
              return false;
            }
            if (signup_step == 2) {
              this.props.navigation.navigate('SignupStep2CProfile');
              return false;
            }
            if (signup_step == 3) {
              this.props.navigation.navigate('SignupStep3CProfile');
              return false;
            }
            if (signup_step == 4) {
              this.props.navigation.navigate('SignupStep4CProfile');
              return false;
            }
            if (signup_step == 5) {
              this.props.navigation.navigate('SignupStep5CProfile');
              return false;
            } else {
              this.props.navigation.navigate('SignupStep6BuySubscription', {
                pagenev: 0,
              });
              return false;
            }
          } else {
            consolepro.consolelog('I am recruiter');
            this.props.navigation.navigate('R_SignupDetails');
            return false;
          }
        } else {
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

  //---------------------SetCountryCode function -------------
  SetCountryCode = (item, index) => {
    consolepro.consolelog({item, index});
    let data = this.state.country_code_arr;
    let len = this.state.country_code_arr.length;
    for (let i = 0; i < len; i++) {
      data[i].status = false;
    }

    data[index].status = !data[index].status;
    this.setState({
      country_code: data[index].code,
      country_code_modal: false,
      country_code_arr: data,
    });
  };

  //----------------SetCountryCode funtion end------------//

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <KeyboardAwareScrollView
          contentContainerStyle={{
            flexGrow: 1,
            backgroundColor: Colors.whiteColor,
          }}
          showsVerticalScrollIndicator={false}>
          <Image
            source={localimag.HeaderImage}
            resizeMode="cover"
            style={{
              height: (mobileW * 28) / 100,
              width: mobileW,
              justifyContent: 'center',
              alignSelf: 'center',
            }}></Image>

          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: 'center',
              bottom: 10,
            }}>
            <Text
              style={{
                fontSize: (mobileW * 7) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
              }}>
              {Lang_chg.Welcome[config.language]}
            </Text>
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.Grey3,
                paddingTop: (mobileH * 0.5) / 100,
              }}>
              {Lang_chg.CreateAnAccount[config.language]}
            </Text>

            {/* ----------FullName---------- */}
            <Text style={styles.Labeltxt}>
              {Lang_chg.fullname_txt[config.language]}
            </Text>
            <View style={styles.ViewText}>
              <View style={{width: '6%'}}>
                <Image style={styles.image} source={localimag.UserIcon}></Image>
              </View>
              <TextInput
                //value={"" + this.state.name + ""}
                style={styles.TextInputStyle}
                ref={input => {
                  this.textinput = input;
                }}
                onChangeText={txt => {
                  this.setState({fullname: txt});
                }}
                value={this.state.fullname}
                maxLength={100}
                keyboardType={'default'}
                returnKeyLabel="done"
                returnKeyType="done"
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                placeholderTextColor={Colors.GreyPlaceholder}
                placeholder={Lang_chg.EnterFullName[config.language]}
              />
            </View>
            <View
              style={{
                width: '100%',
                alignSelf: 'center',
                borderBottomWidth: 0.8,
                borderBottomColor: Colors.greyColor,
              }}></View>

            {/* ----------Email---------- */}
            <Text style={styles.Labeltxt}>
              {Lang_chg.Email[config.language]}
            </Text>
            <View style={styles.ViewText}>
              <View style={{width: '6%'}}>
                <Image style={styles.image} source={localimag.MailIcon}></Image>
              </View>
              <TextInput
                value={'' + this.state.email + ''}
                style={styles.TextInputStyle}
                ref={input => {
                  this.textinput = input;
                }}
                onChangeText={txt => {
                  this.setState({email: txt});
                }}
                maxLength={100}
                keyboardType={'email-address'}
                returnKeyLabel="done"
                returnKeyType="done"
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                placeholderTextColor={Colors.GreyPlaceholder}
                placeholder={Lang_chg.EmailText[config.language]}
              />
            </View>
            <View
              style={{
                width: '100%',
                alignSelf: 'center',
                borderBottomWidth: 0.8,
                borderBottomColor: Colors.greyColor,
              }}></View>

            {/* ----------Password---------- */}
            {this.state.password_hide != true && (
              <>
                <Text style={styles.Labeltxt}>
                  {Lang_chg.Password[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{width: '6%'}}>
                    <Image
                      style={styles.image}
                      source={localimag.PasswordIcon}></Image>
                  </View>
                  <TextInput
                    value={'' + this.state.password + ''}
                    style={styles.TextInputStyle}
                    ref={input => {
                      this.textinput = input;
                    }}
                    onChangeText={txt => {
                      this.setState({password: txt});
                    }}
                    maxLength={16}
                    keyboardType={'default'}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext1}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.PasswordText[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.eyepress1({securetext1: !this.state.securetext1});
                    }}
                    style={{
                      alignSelf: 'center',
                      position: 'absolute',
                      justifyContent: 'center',
                      right: -2,
                      alignSelf: 'center',
                    }}>
                    {this.state.securetext1 ? (
                      <Image
                        source={localimag.hideEyeIcon}
                        style={{
                          height:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}></Image>
                    ) : (
                      <Image
                        source={localimag.ShowIcon}
                        style={{
                          height:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}></Image>
                    )}
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '100%',
                    alignSelf: 'center',
                    borderBottomWidth: 0.8,
                    borderBottomColor: Colors.greyColor,
                  }}></View>

                {/* ----------ConfirmPassword---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.Confirm_Password[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{width: '6%'}}>
                    <Image
                      style={styles.image}
                      source={localimag.PasswordIcon}></Image>
                  </View>
                  <TextInput
                    value={'' + this.state.confirmpassword + ''}
                    style={styles.TextInputStyle}
                    ref={input => {
                      this.textinput = input;
                    }}
                    onChangeText={txt => {
                      this.setState({confirmpassword: txt});
                    }}
                    maxLength={16}
                    keyboardType={'default'}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext2}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.EnterConfirmPassword[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({securetext2: !this.state.securetext2});
                    }}
                    style={{
                      alignSelf: 'center',
                      position: 'absolute',
                      justifyContent: 'center',
                      right: -2,
                      alignSelf: 'center',
                    }}>
                    {this.state.securetext2 ? (
                      <Image
                        source={localimag.hideEyeIcon}
                        style={{
                          height:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}></Image>
                    ) : (
                      <Image
                        source={localimag.ShowIcon}
                        style={{
                          height:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == 'ios'
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}></Image>
                    )}
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '100%',
                    alignSelf: 'center',
                    borderBottomWidth: 0.8,
                    borderBottomColor: Colors.greyColor,
                  }}></View>
              </>
            )}

            {/* -----------accept all T&C------------ */}
            <View
              style={{
                width: (mobileW * 90) / 100,
                marginTop: (mobileH * 2) / 100,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {/* <TouchableOpacity
                                onPress={() => this.remember_me()}
                                style={{ flexDirection: 'row', alignItems: 'center', }}>

                                {this.state.remember_me ?
                                    <Image style={{
                                        width: mobileW * 8 / 100,
                                        height: mobileW * 8 / 100,
                                        resizeMode: 'contain'
                                    }} source={localimag.Check} /> : <Image style={{
                                        width: mobileW * 8 / 100,
                                        height: mobileW * 8 / 100,
                                        resizeMode: 'contain'
                                    }} source={localimag.Uncheck} />}


                                <Text style={{ color: Colors.black_color, fontFamily: Font.FontMedium, fontSize: mobileW * 3.3 / 100, marginLeft: mobileW * 2 / 100 }}>{Lang_chg.iaccept_txt[config.language]}</Text>
                            </TouchableOpacity> */}

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => this.remember_me()}
                style={{flexDirection: 'row', alignItems: 'center'}}>
                {this.state.remember_me ? (
                  <Image
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                      resizeMode: 'contain',
                    }}
                    source={localimag.uncheck}
                  />
                ) : (
                  <Image
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                      resizeMode: 'contain',
                    }}
                    source={localimag.check}
                  />
                )}
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontBold,
                    fontSize: (mobileW * 3) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}>
                  {Lang_chg.iaccept_txt[config.language]}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  this.props.navigation.navigate('Contentpage', {
                    pagename: Lang_chg.terms_txt[config.language],
                    contentpage: 2,
                    type: this.state.type,
                  })
                }
                style={{
                  // marginTop: (mobileW * 1) / 100,

                  // height: (mobileH * 2.5) / 100,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View
                  // onPress={() => this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.terms_txt[config.language], contentpage: 2 ,type:this.state.type})}
                  style={{
                    // marginTop: (mobileW * 1) / 100,
                    borderBottomWidth: 1,
                    borderBottomColor: Colors.greyColor,
                    marginLeft: (mobileW * 1) / 100,
                    // height: (mobileH * 2.5) / 100,
                  }}>
                  <Text
                    style={{
                      color: Colors.lightBlck,
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 3) / 100,
                    }}>
                    {Lang_chg.terms_txt[config.language]}
                  </Text>
                </View>
              </TouchableOpacity>
              <View style={{}}>
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontFamily: Font.FontBold,
                    fontSize: (mobileW * 3) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}>
                  {Lang_chg.and_txt[config.language]}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  this.props.navigation.navigate('Contentpage', {
                    pagename: Lang_chg.Privacy_policy_txt[config.language],
                    contentpage: 1,
                    type: this.state.type,
                  })
                }
                style={{}}>
                <View
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: Colors.greyColor,
                    marginLeft: (mobileW * 1) / 100,
                  }}>
                  <Text
                    style={{
                      color: Colors.lightBlck,
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 3) / 100,
                    }}>
                    {Lang_chg.Privacy_policy_txt[config.language]}
                  </Text>
                </View>
              </TouchableOpacity>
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
                  this.state.social_data == 'NA'
                    ? this.signup_btn()
                    : this._btnSocialDataSubmit();
                }}

                // onPress={() => { this.props.navigation.navigate('OtpVerification', { type: this.state.type }) }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                  <Text style={styles.Buttontxt}>
                    {' '}
                    {Lang_chg.SignUp[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* ---------don't have account--------- */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: (mobileW * 12) / 100,
                // position:'absolute',bottom:1,
                marginBottom: (mobileW * 6) / 100,
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 4) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.black_color,
                }}>
                {Lang_chg.HaveAccount[config.language]}
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  this.props.navigation.navigate('Login');
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.Greentxt,
                    paddingLeft: (mobileW * 1) / 100,
                  }}>
                  {Lang_chg.SignIn[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}
export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.theme_color,
  },
  view1: {
    backgroundColor: Colors.back_color,
    height: (mobileH * 8) / 100,
    flexDirection: 'row',
    width: (mobileW * 88) / 100,
    alignSelf: 'center',
    alignItems: 'center',
  },
  TextInputStyle: {
    width: '94%',
    color: Colors.black_color,
    justifyContent: 'center',
    paddingLeft: (mobileW * 0.8) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingTop:
      config.device_type == 'ios' ? (mobileW * 3) / 100 : (mobileW * 2.3) / 100,
    paddingBottom:
      config.device_type == 'ios' ? (mobileW * 3.4) / 100 : (mobileW * 2) / 100,
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 88) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
    // paddingBottom:mobileW*1/100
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
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
});
