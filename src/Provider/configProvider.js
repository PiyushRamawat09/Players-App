import {Platform, Alert} from 'react-native';
import base64 from 'react-native-base64';
import {
  msgProvider,
  localStorage,
  msgText,
  msgTitle,
  apifuntion,
  consolepro,
} from './utilslib/Utils';
import firebase from 'firebase';
import {GoogleSignin} from 'react-native-google-signin';

global.player_id_me1 = '123456';
//--------------------------- Config Provider Start -----------------------
class configProvider {
  baseURL = 'https://11playrs.com/app/webservice/';
  pdf_url = 'https://11playrs.com/app/webservice/pdf_file/';
  img_url = 'https://11playrs.com/app/webservice/images/';
  img_url1 = 'https://11playrs.com/app/webservice/images/';
  img_url2 = 'https://11playrs.com/app/webservice/images/';
  img_url3 = 'https://11playrs.com/app/webservice/images/';
  img_url4 = 'https://11playrs.com/app/webservice/videos/';
  login_type = 'app';
  onesignalappid = '';
  oneSignalAuthorization = '';
  firebaseServerKey =
    '';
  mapkey = '';
  zego_appId = "";
  zego_appSign =
    '';
  maplanguage = 'en';
  language = 0;
  player_id = '123456';
  player_id_me = '123456';
  device_type = Platform.OS;
  loading_type = false;
  latitude = 37.0902;
  longitude = 95.7129;
  country_code = '+1';
  demoemail = 'demo@mailinator.com';
  password = '123456';
  namevalidation = /^[^-\s][a-zA-Z0-9_\s-]+$/;
  emailvalidation =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  mobilevalidation = /^[0-9\_]+$/;
  amountvalidation = /^[0-9\_.]+$/;
  passwordvalidation = /^\S{3,}$/;
  messagevalidation = /^[^-\s][a-zA-Z0-9_\s- ,]+$/;
  url_validation = new RegExp('^(http|https)://', 'i');
  textalign = 'right';
  app_status = 1; //---0=prototype,1=dynamic
  appname = 'Soccer';
  user_type = ''; //0=admin,1=player,2=club,3=recuriter,4=subadmin
  headersapi = {
    Authorization:
      'Basic ' +
      base64.encode(base64.encode('mario') + ':' + base64.encode('carbonell')),
    Accept: 'application/json',
    'Content-Type': 'multipart/form-data',
    'Cache-Control': 'no-cache,no-store,must-revalidate',
    Pragma: 'no-cache',
    Expires: 0,
  };
  GetPlayeridfunctin = player_id => {
    player_id_me1 = player_id;
  };

  checkUserDeactivate = async navigation => {
    setTimeout(() => {
      msgProvider.toast(msgText.accountDeactivated[config.language], 'long');
      this.AppLogout(navigation);
    }, 500);
    return false;
  };
  on_skip_click = async () => {
    consolepro.consolelog('I am in on skip clicked');
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) {
      consolepro.consolelog({error});
      //alert(error);
    }
    // LoginManager.logOut();
    localStorage.removeItem('socialdata');
  };
  subscription_alert = async navigation => {
    Alert.alert(
      'Alert',
      'Please Buy Subscription First',
      [
        {
          text: msgTitle.cancel[0],
        },
        {
          text: msgTitle.ok[0],
          onPress: () => {
            navigation.navigate('SignupStep6BuySubscription', {pagenev: 1});
          },
        },
      ],
      {cancelable: false},
    );
  };
  AppLogout = async navigation => {
    console.log('AppLogout');
    global.content_arr = 'NA';

    if (this.app_status == 0) {
      navigation.navigate('SelectType');
    } else {
      //----------------------- if get user login type -------------
      var userdata = await localStorage.getItemObject('user_arr');
      var type = userdata.user_type;
      var password = await localStorage.getItemString('password');
      var email = await localStorage.getItemString('email');

      console.log(password);
      console.log(email);
      console.log(userdata);

      if (userdata != null) {
        if (userdata.login_type == 'app') {
          localStorage.clear();

          navigation.navigate('SelectType');
        } else if (userdata.login_type == 'facebook') {
          console.log('face boook login');
          LoginManager.logOut();
          localStorage.clear();

          navigation.navigate('SelectType');
        } else if (userdata.login_type == 'google') {
          console.log('google login');
          try {
            await GoogleSignin.revokeAccess();
            await GoogleSignin.signOut();
          } catch (error) {
            consolepro.consolelog({error});
            //alert(error);
          }
          localStorage.clear();

          navigation.navigate('SelectType');
        } else if (userdata.login_type == 'apple') {
          console.log('face boook login');
          localStorage.clear();
          navigation.navigate('SelectType');
        } else if (userdata.login_type == 5) {
          console.log('face boook login');
        }
      } else {
        console.log('user arr not found');
      }
    }
  };

  //-----------------------email send function--------------
  mailsendfunction = email_arr => {
    console.log('email_arr', email_arr);
    for (let i = 0; i < email_arr.length; i++) {
      var email = email_arr[i].email;
      var mailcontent = email_arr[i].mailcontent;
      var mailsubject = email_arr[i].mailsubject;
      var fromName = email_arr[i].fromName;
      var url = this.baseURL + 'mailFunctionsSend.php';
      var data = new FormData();
      data.append('email', email);
      data.append('mailcontent', mailcontent);
      data.append('mailsubject', mailsubject);
      data.append('fromName', fromName);
      data.append('mail_file', 'NA');
      consolepro.consolelog('verification==', data);

      // api calling start==============================
      apifuntion.postApi(url, data, 1).then(obj => {
        consolepro.consolelog('email_arr', obj);

        if (obj.success == 'true') {
          consolepro.consolelog('Response', 'Mail Send Success');
        } else {
          consolepro.consolelog('Response', 'mail not send');
        }
        // api calling end==============================
      });
    }
  };
}
//--------------------------- Config Provider End -----------------------

export const config = new configProvider();
{
  /* <View style={{width:mobileW*90/100,alignSelf:'center',alignItems:'center',marginTop:mobileH*15/100}}>
                         <Text style={{fontSize:mobileW*4/100,color:Colors.black_color,fontFamily:Font.FontMedium}}>No news/video available</Text>
                    </View> */
}

// {{API_URL}}/get_all_recruiters.php?user_id=32&recruiter_name=A
// {{API_URL}}/search_recruiter_acc_to_location.php?user_id=35&latitude=22.02352&longitude=75.02356
// {{API_URL}}/search_recruiter_acc_to_language.php?user_id=35&language_id=2
// {{API_URL}}/club_all_player_and_open_profile.php?user_id=4&position_id=2&nationality_id=2&age=22
