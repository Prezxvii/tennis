import React from 'react';
import { Card, Title, Paragraph } from 'react-native-paper';
import { StyleSheet } from 'react-native';

const CourtCard = ({ name, location, image, onPress}) => {
  return (
    <Card style={Style.card} onPress={onPress}>
      <Card.Cover source={{ uri: image}} style={StyleSheet.cover} />
      <Card.Content>
        <Title style={Style.title}>{name}</Title>
        <Paragraph>{location}</Paragraph>
      </Card.Content>
    </Card>
  );
};

const Style = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 4,
  },
  cover: {
    height: 150,
  },
  title: {
    marginTop: 8,
  },
});

export default CourtCard;