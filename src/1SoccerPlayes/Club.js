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

export default class Club extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      club_arr: '',
      club_arr1: '',
      refresh: false,
      search_name: '',
      user_id: '',
      isFilter: false,
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
    localStorage.removeItem('playerClubFilter');
  }

  async componentDidMount() {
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
        this.setState({search_name: ''});
        let filter_arr = await localStorage.getItemObject('playerClubFilter');
        consolepro.consolelog('filter_arr', filter_arr);
        if (filter_arr != null) {
          this.setState({
            club_arr: filter_arr.filter_arr,
            club_arr1: filter_arr.filter_arr,
          });
        } else {
          this.getClubs(1);
        }
      },
    );

    this.getClubs(0);
  }
  handleBackPress = () => {
    return true;
  };

  _searchClubs = textToSearch => {
    let {club_arr} = this.state;
    this.setState({search_name: textToSearch});
    let data1 = this.state.club_arr1;
    if (data1 != 'NA') {
      consolepro.consolelog('data1', data1);
      if (data1 != 'NA') {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({club_arr: newData});
        } else if (newData.length <= 0) {
          this.setState({club_arr: 'NA'});
        }
      }
    }
  };
  getClubs = async page => {
    //     let filter_arr=await localStorage.getItemObject('playerClubFilter')
    // consolepro.consolelog('filter_arr',filter_arr)
    // if(filter_arr!=null){
    //     this.setState({ club_arr: filter_arr ,club_arr1:filter_arr})
    // }
    // else{

    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
    }
    let url =
      config.baseURL +
      'get_all_clubs.php?user_id=' +
      user_id_get +
      '&club_name=' +
      '';
    // let url = config.baseURL + "get_all_clubs.php?user_id=" + user_id_get ;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data = obj.club_arr;
          if (data != 'NA') {
            this.setState({club_arr: data, club_arr1: data});
          } else {
            this.setState({club_arr: 'NA', club_arr1: 'NA'});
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

  _onRefresh = async () => {
    localStorage.removeItem('playerClubFilter');
    this.setState({refresh: true});
    this.setState({search_name: ''});
    setTimeout(() => {
      this.getClubs(1);
    }, 500);
  };

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
        }}>
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.whiteColor}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* ==========start Model======= */}
          <Modal
            animationType="slide"
            visible={this.state.isFilter}
            onRequestClose={() => {
              {
                this.setState({isFilter: false});
              }
            }}>
            <SafeAreaView style={{backgroundColor: Colors.theme_color}}>
              <StatusBar
                hidden={false}
                backgroundColor={Colors.theme_color}
                translucent={false}
                barStyle="dark-content"
                networkActivityIndicatorVisible={true}
              />
              <View
                style={{
                  backgroundColor: Colors.theme_color,
                  height: (mobileH * 9) / 100,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: mobileW,
                }}>
                <TouchableOpacity
                  style={{
                    width: (mobileW * 8) / 100,
                    height: (mobileW * 7) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                    left: (mobileW * 2) / 100,
                  }}
                  onPress={() => this.setState({isFilter: false})}>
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
                    // width: mobileW * 85 / 100,
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                      marginRight: (mobileW * 5) / 100,
                    }}>
                    {Lang_chg.Filter_txt[config.language]}
                  </Text>
                </View>
                <View></View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{}}
                keyboardShouldPersistTaps="handled">
                <View
                  style={{
                    width: mobileW,
                    height: mobileH,
                    alignItems: 'center',
                    borderTopRightRadius: (mobileW * 3) / 100,
                    borderTopLeftRadius: (mobileW * 3) / 100,
                    backgroundColor: Colors.whiteColor,
                  }}>
                  {/* =================country========= */}
                  <Text style={styles.textHadingStyle}>
                    {Lang_chg.Country_txt[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: (mobileW * 2) / 100,
                      paddingTop: (mobileW * 2) / 100,
                    }}>
                    <View style={{}}>
                      <Image
                        style={styles.iconStyle}
                        source={localimag.flagicon}></Image>
                    </View>
                    <Text
                      style={{
                        width: (mobileW * 79) / 100,
                        color: Colors.Grey1,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.SelectCountry_txt[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* ===================city============== */}
                  <Text style={styles.textHadingStyle}>
                    {Lang_chg.City_txt[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: (mobileW * 2) / 100,
                      paddingTop: (mobileW * 2) / 100,
                    }}>
                    <View style={{}}>
                      <Image
                        style={styles.iconStyle}
                        source={localimag.location2}></Image>
                    </View>
                    <Text
                      style={{
                        width: (mobileW * 79) / 100,
                        color: Colors.Grey1,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.selectcity_txt[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* ===================postion============== */}
                  <Text style={styles.textHadingStyle}>
                    {Lang_chg.postion_txt[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: (mobileW * 2) / 100,
                      paddingTop: (mobileW * 2) / 100,
                    }}>
                    <View style={{}}>
                      <Image
                        style={styles.iconStyle}
                        source={localimag.SoccerPlayer}></Image>
                    </View>
                    <Text
                      style={{
                        width: (mobileW * 79) / 100,
                        color: Colors.Grey1,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.select_position_txt[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* =================Division========= */}
                  <Text style={styles.textHadingStyle}>
                    {Lang_chg.Division[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: (mobileW * 2) / 100,
                      paddingTop: (mobileW * 2) / 100,
                    }}>
                    <View style={{}}>
                      <Image
                        style={styles.iconStyle}
                        source={localimag.Division}></Image>
                    </View>
                    <Text
                      style={{
                        width: (mobileW * 79) / 100,
                        color: Colors.Grey1,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.SelectDivision[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </View>
                  <View style={styles.BottomLine}></View>

                  {/* =============TeamClub========= */}
                  <Text style={styles.textHadingStyle}>
                    {Lang_chg.TeamClubName_txt[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: (mobileW * 2) / 100,
                      paddingTop: (mobileW * 2) / 100,
                    }}>
                    <View style={{}}>
                      <Image
                        style={styles.iconStyle}
                        source={localimag.football}></Image>
                    </View>
                    <Text
                      style={{
                        width: (mobileW * 79) / 100,
                        color: Colors.Grey1,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.selectTeamClub_txt[config.language]}
                    </Text>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      borderBottomWidth: 0.4,
                      borderBottomColor: Colors.black_color,
                      marv: (mobileH * 1) / 100,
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
                      // onPress={() => { this.props.navigation.navigate('') }}
                    >
                      <LinearGradient
                        style={styles.LinearButton}
                        start={{x: 1, y: 0}}
                        end={{x: 1, y: 1}}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                        <Text style={styles.Buttontxt}>
                          {' '}
                          {Lang_chg.search[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </Modal>

          <View
            style={{
              backgroundColor: Colors.theme_color,
              height: (mobileH * 9) / 100,
              flexDirection: 'row',
              alignItems: 'center',
              // marginTop:mobileH*2/100,ß
              width: mobileW,
            }}>
            <View
              style={{
                width: (mobileW * 85) / 100,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                  paddingLeft: (mobileW * 16) / 100,
                }}>
                {Lang_chg.Clubs[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              style={{
                width: (mobileW * 14) / 100,
                height: (mobileW * 9) / 100,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() =>
                this.props.navigation.navigate('PlayerClubFilter')
              }>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.filter1}></Image>
            </TouchableOpacity>
          </View>

          <View
            style={{
              width: mobileW,
              // height: mobileH,
              alignItems: 'center',
              // paddingBottom: mobileH * 7 / 100,
              borderTopRightRadius: (mobileW * 3) / 100,
              borderTopLeftRadius: (mobileW * 3) / 100,
              backgroundColor: Colors.whiteColor,
            }}>
            <View
              style={{
                marginTop: (mobileH * 3.5) / 100,
                // marginBottom: mobileH * 1.2 / 100,
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',

                height: (mobileH * 6) / 100,
                borderRadius: (mobileW * 7) / 100,
                borderColor: Colors.Grey2,
                borderWidth: (mobileW * 0.1) / 100,
                backgroundColor: Colors.whiteColor,
              }}>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  resizeMode="contain"
                  style={{
                    paddingLeft: (mobileW * 6) / 100,
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                  }}
                  source={localimag.SearchIcon}></Image>
              </View>
              <TextInput
                keyboardType="default"
                returnKeyType="done"
                // onChangeText={(txt) => { this.setState({search_name:txt}) }}
                onChangeText={txt => this._searchClubs(txt)}
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                ref={input => {
                  this.search_name = input;
                }}
                maxLength={50}
                style={{
                  color: Colors.black_color,
                  width: (mobileW * 70) / 100,
                  fontSize: (mobileW * 3.75) / 100,
                  fontFamily: Font.FontMedium,
                }}
                placeholder={Lang_chg.SearchClubByName[config.language]}
                placeholderTextColor={Colors.placeholder_color}
                value={'' + this.state.search_name + ''}></TextInput>
              <TouchableOpacity
                onPress={() => {
                  this.search_name.clear(),
                    this.setState({
                      club_arr: this.state.club_arr1,
                    });
                }}
                style={{
                  width: '10%',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  paddingRight: (mobileW * 2) / 100,
                }}>
                <Image
                  style={{width: 15, height: 15, resizeMode: 'contain'}}
                  source={localimag.gray_cancel}></Image>
              </TouchableOpacity>
            </View>
          </View>
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              alignItems: 'center',
              paddingBottom: (mobileH * 20) / 100,
              backgroundColor: Colors.whiteColor,
            }}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={this.state.refresh}
                onRefresh={this._onRefresh}
                tintColor={Colors.theme_color}
                colors={[Colors.theme_color]}
              />
            }>
            <View
              style={{
                width: (mobileW * 95) / 100,
                alignSelf: 'center',
                marginTop: (mobileH * 2) / 100,
                // backgroundColo:Colors.redColor
                // backgroundColor:'red'
              }}>
              {this.state.club_arr != 'NA' ? (
                <FlatList
                  data={this.state.club_arr}
                  numColumns={3}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{}}
                  renderItem={({item, index}) => (
                    <View>
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('ClubDetail', {
                            club_id: item.club_id,
                          })
                        }
                        style={{
                          height: (mobileH * 17) / 100,
                          width: (mobileW * 29.38) / 100,
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: item.club_color[0],
                          borderRadius: (mobileW * 1) / 100,
                          marginHorizontal: (mobileW * 1) / 100,
                          marginVertical: (mobileW * 1) / 100,
                          paddingBottom: (mobileH * 1.5) / 100,
                        }}>
                        <Image
                          source={
                            item.image != null
                              ? {uri: config.img_url + item.image}
                              : localimag.userplaceholder
                          }
                          resizeMode="contain"
                          style={{
                            marginTop: (mobileH * 5) / 100,
                            height: (mobileW * 15) / 100,
                            width: (mobileW * 15) / 100,
                          }}></Image>
                        <Text
                          numberOfLines={2}
                          style={{
                            color: item.club_color[1],
                            alignSelf: 'center',
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3) / 100,
                            textAlign: 'center',
                            marginTop: (mobileH * 1) / 100,
                            width: (mobileW * 25) / 100,
                          }}>
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                />
              ) : (
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    alignItems: 'center',
                    marginTop: (mobileH * 10) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.black_color,
                      fontFamily: Font.FontMedium,
                    }}>
                    {Lang_chg.empthyclub[config.language]}
                  </Text>
                </View>
              )}
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          <Footer
            activepage="Club"
            usertype={1}
            footerpage={[
              {
                fname: 'Home',
                name: 'PlayerHome',
                image: localimag.homeinactive_icon,
                activeimage: localimag.homeactive_icon,
              },
              {
                fname: 'Clubs',
                name: 'Club',
                image: localimag.clubinactive_icon,
                activeimage: localimag.clubactive_icon,
              },
              {
                fname: 'Recruiters',
                name: 'Recruiters',
                image: localimag.Recruitersinactive_icon,
                activeimage: localimag.Recruitersactive_icon,
              },
              {
                fname: 'Proposals',
                name: 'Proposals',
                image: localimag.proposalinactive_icon,
                activeimage: localimag.propasolactive_icon,
              },
              {
                fname: 'Profile',
                name: 'PlayerProfile',
                image: localimag.profileinactive_icon,
                activeimage: localimag.profileactive_icon,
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
        </HideWithKeyboard>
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
    height: (mobileW * 40) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },
  iconStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
  textHadingStyle: {
    width: (mobileW * 90) / 100,
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },

  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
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
  BottomLine: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 1) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
});
