import { Text, View,Pressable,StyleSheet } from 'react-native'
interface Props {
    label :String;
    onPress:? () => void;
    onLongPress:?() => void;
    position?: 'left' | 'right'
}

export default function FAB ({label,onPress,onLongPress,position='right'} : Props)// desestructuro mis props 
{
    return (
      <Pressable
        style={({pressed}) => [styles.floatingButton, 
            position === 'left' ? styles.positionLeft: styles.positionRight,
            pressed ? { opacity: 0.7} : { opacity:1},
            ]} 
        onPress={ onPress }
        onLongPress={ onLongPress}>
        <Text style={{ color: 'white' ,fontSize:20}}>{label}</Text>
      </Pressable>
    )
}


const styles = StyleSheet.create({
  
  floatingButton:{
    position:'absolute',
    bottom:20,
    backgroundColor:'#65558F',
    padding:20,
    borderRadius: 15,
    shadowColor: '#000',//solo en ios
    shadowOffset: { width:0, height:4},
    shadowOpacity: 0.3,
    elevation:3,
    shadowRadius:4
  },
  positionRight: {
    right:20
  },
  positionLeft: {
    left:20
  }
});
