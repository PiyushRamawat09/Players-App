import React from 'react';
import { consolepro } from '../Provider/utilslib/Utils';
import OneSignal from 'react-native-onesignal';
import { config } from './configProvider';
import { localStorage } from './localStorageProvider';
import { msgProvider, msgTitle, msgText } from './messageProvider';
import { notification } from './NotificationProvider';
global.propsnavigation
class Pushnotificationredirection {
  //----------------- message buttons
  constructor() {

  }
  redirectfun(props) {
    global.propsnavigation = props;
    OneSignal.setNotificationOpenedHandler(notification => {
      console.log('notification', notification)
      this.onOpened(notification)

    });

    OneSignal.setNotificationWillShowInForegroundHandler(notifReceivedEvent => {

      consolepro.consolelog('notifReceivedEvent', notifReceivedEvent)

      this.onReceived(notifReceivedEvent)
    });

  }
  onReceived = async (openResult) => {
    let result = await localStorage.getItemObject('user_arr')
    consolepro.consolelog('result', result)
    if (result != null) {
      var user_type = result.user_type
    }
    // const { navigation } = this.props;
    let navigation = propsnavigation
    var datajson = openResult.notification.additionalData.action_json;

    console.log('check come', datajson)
    var chat_user = datajson.user_id;
    setTimeout(() => {
      if (datajson.action == 'video_chat') {
        navigation.navigation.navigate('ZegoVideoCall', {
          other_user_id: datajson.other_user_id,
          proposal_id: datajson.proposal_id,
          room_id: datajson.room_id,
          status: 'income',
          token: datajson.token,
          video_call_id: datajson.action_id,
        });
      }

      if (datajson.action == 'video_call_end') {
        if (user_type == 2) {
          navigation.navigation.navigate('TeamHome');
          //navigation.navigation.navigate('T_ProposalDetailPlayer',{'proposal_id':datajson.proposal_id,'project_id':0,'type':1})
        }
        else {
          navigation.navigation.navigate('PlayerHome');
          //navigation.navigation.navigate('Proposal_By_Me',{'proposal_id':datajson.proposal_id,'club_id':datajson.user_id})
        }


      }
    }, 600);

  }

  onOpened = async (openResult) => {
    let navigation = propsnavigation
    console.log('openResult: ', openResult.notification.additionalData);

    var datajson = openResult.notification.additionalData.action_json;
    var user_id = datajson.user_id;
    var other_user_id = datajson.other_user_id;
    var action_id = datajson.action_id;
    var action = datajson.action;
    var userdata = await localStorage.getItemObject('user_arr')
    console.log('datajson_user_id', datajson.user_id)
    console.log('datajson', datajson)

    if (userdata.user_id == other_user_id) {
      other_user_id = datajson.user_id
    }
    if (userdata != null) {
      console.log('navigation run')

      // if ((action == 'ask_more_information')) {

      //   navigation.navigation.navigate('Proposal_By_Me',{"proposal_id": action_id,"club_id":other_user_id,'project_id':0})

      // }
      if (action == 'chat_single') {

        var image = datajson.image;
        if (image != null) {
          image = config.img_url1 + image;
        }
        console.log('I am image', image)

        navigation.navigation.navigate('Chat',
          {
            'chatdata': {
              'other_user_id': other_user_id,
              'other_user_name': datajson.SenderName,
              'image': image,
              'blockstatus': 'no',
            }
          })
      }
      // =======type 1
      // send by club to player
      if (action == 'proposal_send_direct' || action == 'ask_more_information_by_player_direct' || action == 'reschedule_meeting' || action == 'accept_meeting') {

        this.props.navigation.navigate('T_ProposalDetailPlayer', { 'proposal_id': action_id, 'project_id': 0, 'type': 1 })

      }
      // when  player send proposal on club's project 
      if (action == 'proposal_send_on_project' || action == 'ask_more_information_on_project' || action == 'reschedule_meeting_on_project' || action == 'accept_meeting_on_project' || action == 'rejected_club') {

        this.props.navigation.navigate('T_SubmitQue', { 'proposal_id': action_id, 'player_id': user_id, })

      }
      // type==2 
      if ((action == 'open_to_negotiate' || action == 'ask_more_information_by_me' || action == 'ask_more_information_by_me' || action == 'counter_offer_letter' || action == 'reschedule_meeting_club' || action == 'accept_meeting_club')) {

        this.props.navigation.navigate('T_ProposalDetailPlayer', { 'proposal_id': action_id, 'project_id': 0, 'type': 2 })

      }

      //player side
      // proposal send by player(Me) direct proposal to club project_id==0 send_by=0
      if ((action == 'ask_more_information') || (action == 'meeting_scheduled') ||
        (action == 'meeting_scheduled_by_player_direct') || (action == 'meeting_rescheduled_by_player_direct') ||
        (action == 'meeting_scheduled_on_project')
      ) {
        consolepro.consolelog('I am in Proposal_By_Me condition')
        this.props.navigation.navigate('Proposal_By_Me', { "proposal_id": action_id, "club_id": user_id })


      }
      if (action == 'proposal_request' || action == 'ask_more_information_club' || action == 'offer_leetter' || action == 'meeting_scheduled_by_club' || action == 'meeting_rescheduled_by_club') {
        this.props.navigation.navigate('ProposalBy_TeamClub', { "proposal_id": action_id, "club_id": user_id })
      }
    }
    else {
      navigation.navigation.navigate('Login')
    }
  }

}

export const pushnotification = new Pushnotificationredirection();