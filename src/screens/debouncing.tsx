import React, { useMemo } from 'react';
import { Text, View, StyleSheet } from 'react-native';
// import debounce from 'lodash/debounce';
import { debounce, throttle } from 'lodash';

const Debouncing = () => {

    const [count, setCount] = React.useState(0);

    //     const debouncingInc = React.useMemo(
    //     () =>
    //       debounce(() => {
    //         setCount(prev => prev + 1);
    //       }, 500),
    //     []
    //   );

    //    const debouncingDec = React.useMemo(
    //     () =>
    //       debounce(() => {
    //         setCount(prev => prev - 1);
    //       }, 500),
    //     []
    //   );

    //  const throttleInc = useMemo(
    //     () =>
    //         throttle(() => {
    //             setCount(prev => prev + 1);
    //         }, 1000), // 1 second
    //     []
    // );

    // const throttleDec = useMemo(
    //     () =>
    //         throttle(() => {
    //             setCount(prev => prev - 1);
    //         }, 1000), // 1 second
    //     []
    // );

    const debouncingInc = React.useCallback(
        debounce(() => {
            setCount(prev => prev + 1);
        }, 550),
        []
    );

    const debouncingDec = React.useCallback(
        debounce(() => {
            setCount(prev => prev - 1);
        }, 550),
        []
    );

   
    // const throttleInc = React.useCallback(
    //     throttle(() => {
    //         setCount(prev => prev + 1);
    //     }, 550),
    //     []
    // );

    // const throttleDec = React.useCallback(
    //     throttle(() => {
    //         setCount(prev => prev - 1);
    //     }, 550),
    //     []
    // );

    return (
        <View style={styles.center}>
            <Text>Debouncing</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', alignContent: 'center' }}>
                <Text onPress={debouncingInc} style={{ fontSize: 20, color: 'blue' }}>Inc</Text>
                <Text style={{ fontSize: 20, color: 'black' }}> {count} </Text>
                <Text onPress={debouncingDec} style={{ fontSize: 20, color: 'blue' }}>dec</Text>
            </View>

            {/* <Text>throttle</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', alignContent: 'center' }}>
                <Text onPress={throttleInc} style={{ fontSize: 20, color: 'blue' }}>Inc</Text>
                <Text style={{ fontSize: 20, color: 'black' }}> {count} </Text>
                <Text onPress={throttleDec} style={{ fontSize: 20, color: 'blue' }}>dec</Text>
            </View> */}
        </View>
    );
};



const styles = StyleSheet.create({
    center: {
        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
        // flex: 1,
    },
});

export default Debouncing;