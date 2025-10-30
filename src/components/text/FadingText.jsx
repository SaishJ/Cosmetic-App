import React, {useEffect, useRef, useState} from 'react';
import {View, Text, Animated, StyleSheet} from 'react-native';
import {FONTS} from '../../theme/theme';

const FadingText = ({array}) => {
  const [index, setIndex] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 1300,
        useNativeDriver: true,
      }).start(() => {
        setIndex(prevIndex => (prevIndex + 1) % array.length);
        opacity.setValue(0);
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1300,
          useNativeDriver: true,
        }).start();
      });
    }, 1300);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.text, {opacity}]}>
        • {array[index]?.trim()} •
      </Animated.Text>
    </View>
  );
};

export default FadingText;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 12,
    color: '#FF6C86',
    fontFamily: FONTS.robotoMedium,
  },
});
