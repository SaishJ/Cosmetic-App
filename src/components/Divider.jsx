import { View, StyleSheet} from 'react-native'
import React from 'react'
import { COLORS } from '../theme/theme'

const Divider = () => {
  return (
 <View style={style.divider} ></View>
  )
}

export default Divider

const style=StyleSheet.create({
    divider:{
        backgroundColor:'#EEEEEE'
        ,height:1
    }
})