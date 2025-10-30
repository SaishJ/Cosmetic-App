import {View, Text, Modal, StyleSheet, Image} from 'react-native';
import React from 'react';
import IMAGES from '../../assets/images/images';
import ContainedButton from '../buttons/ContainedButton';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useNavigation} from '@react-navigation/native';

const SuccessModal = ({
  isOpen,
  handleClose,
  content,
  handlePress,
  btnText,
  additionalBtnStyles,
  additionalTextStyles,
  additionalModalStyles,
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      statusBarTranslucent={true}
      onRequestClose={() => {
        // handleClose();
      }}>
      <View style={styles.centeredView}>
        <View style={[styles.modalView, additionalModalStyles]}>
          <Image source={IMAGES.successIcon} style={styles.imageStyle} />
          <Text style={[styles.titleText, additionalTextStyles]}>
            {content}
          </Text>

          <View style={styles.btnContainer}>
            <ContainedButton
              title={btnText}
              additionalBtnStyles={[{flex: 1}, additionalBtnStyles]}
              onPress={() => {
                handleClose();
                handlePress();
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 30,
  },
  modalView: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderRadius: 20,
    alignItems: 'center',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
  },
  imageStyle: {
    marginVertical: 30,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },
  titleText: {
    paddingHorizontal: 20,
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
    lineHeight: 22,
  },
});
