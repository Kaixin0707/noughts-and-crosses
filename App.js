// START: written by me without assistance

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, useWindowDimensions } from 'react-native';

export default function App() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const boardSize = isLandscape
    ? Math.min(height * 0.8, width * 0.42)
    : Math.min(width * 0.85, height * 0.5);
  const styles = makeStyles(boardSize);

  const x = <Text allowFontScaling={false} style={[styles.mark, styles.xMark]}>X</Text>;
  const o = <Text allowFontScaling={false} style={[styles.mark, styles.oMark]}>O</Text>;

  const header = (
    <>
      <Text style={styles.title}>Noughts and Crosses</Text>
      <Text style={styles.turn}>It's X's turn</Text>
    </>
  );

  const board = (
    <View style={styles.board}>
      <View style={[styles.row, styles.bottomLine]}>
        <View style={[styles.cell, styles.rightLine]}>{o}</View>
        <View style={[styles.cell, styles.rightLine]}>{o}</View>
        <View style={styles.cell}>{x}</View>
      </View>
      <View style={[styles.row, styles.bottomLine]}>
        <View style={[styles.cell, styles.rightLine]}>{x}</View>
        <View style={[styles.cell, styles.rightLine]}>{o}</View>
        <View style={styles.cell}>{o}</View>
      </View>
      <View style={styles.row}>
        <View style={[styles.cell, styles.rightLine]}>{x}</View>
        <View style={[styles.cell, styles.rightLine]}>{x}</View>
        <View style={styles.cell}>{o}</View>
      </View>
    </View>
  );

  const footer = (
    <>
      <View style={styles.scores}>
        <Text style={[styles.scoreText, styles.xMark]}>X wins{'\n'}2</Text>
        <Text style={styles.scoreText}>Draws{'\n'}1</Text>
        <Text style={[styles.scoreText, styles.oMark]}>O wins{'\n'}3</Text>
      </View>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>New game</Text>
      </Pressable>
    </>
  );

  return (
    <View style={[styles.container, isLandscape && styles.landscape]}>
      {isLandscape ? (
        <>
          {board}
          <View style={styles.side}>{header}{footer}</View>
        </>
      ) : (
        <>{header}{board}{footer}</>
      )}
      <StatusBar style="light" />
    </View>
  );
}

const makeStyles = (boardSize) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#14101F',
      alignItems: 'center',
      justifyContent: 'center'
    },

    title: {
      fontSize: boardSize * 0.09,
      fontWeight: 'bold',
      color: '#E9E4FF',
      marginBottom: boardSize * 0.03
    },

    turn: {
      fontSize: boardSize * 0.06,
      color: '#FF4FD8',
      marginBottom: boardSize * 0.08
    },

    board: {
      width: boardSize,
      aspectRatio: 1,
      flexDirection: 'column'
    },

    row: {
      flex: 1,
      flexDirection: 'row'
    },

    cell: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    },

    rightLine: {
      borderRightWidth: boardSize * 0.012,
      borderRightColor: '#E9E4FF'
    },

    bottomLine: {
      borderBottomWidth: boardSize * 0.012,
      borderBottomColor: '#E9E4FF'
    },

    mark: {
      fontWeight: 'bold',
      fontSize: boardSize * 0.18,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: boardSize * 0.036,
      padding: boardSize * 0.04
    },

    xMark: {
      color: '#FF4FD8',
      textShadowColor: '#FF4FD8'
    },

    oMark: {
      color: '#B26BFF',
      textShadowColor: '#B26BFF'
    },

    scores: {
      width: boardSize,
      flexDirection: 'row',
      marginTop: boardSize * 0.08,
      paddingVertical: boardSize * 0.04,
      backgroundColor: '#211B33',
      borderRadius: boardSize * 0.02
    },

    scoreText: {
      flex: 1,
      textAlign: 'center',
      fontSize: boardSize * 0.06,
      color: '#E9E4FF'
    },

    button: {
      marginTop: boardSize * 0.05,
      paddingVertical: boardSize * 0.03,
      paddingHorizontal: boardSize * 0.08,
      borderWidth: boardSize * 0.006,
      borderColor: '#E9E4FF',
      borderRadius: boardSize * 0.05
    },

    buttonPressed: {
      backgroundColor: '#6B5E8C',
      transform: [{ scale: 0.95 }],
    },

    buttonText: {
      fontSize: boardSize * 0.055,
      color: '#E9E4FF'
    },

    landscape: {
      flexDirection: 'row',
      gap: boardSize * 0.15
    },

    side: {
      alignItems: 'center'
    }
  });

// END: written by me without assistance