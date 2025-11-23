import React from "react";
import { View, Text, TouchableOpacity, Image} from "react-native";
import { useNavigation } from "@react-navigation/native";
import style from "./style";
import CategoryItem from "../categoryItem";

const CategoryList = () => {

    const navigation = useNavigation();
    const goCategory = () => {
        navigation.navigate('CategoryStackScreen')
    }

    return (
        <View style={style.container}>
            <TouchableOpacity onPress={goCategory} style={style.categoryBoxTitle}>
                <Text style={style.categroryTitle}>Thể thao</Text>
            </TouchableOpacity>
            <View style={style.listItem}>
                <CategoryItem type={'list'} />
                <CategoryItem type={'list'}  />
                <CategoryItem type={'list'}  />
            </View>
        </View>
    )
}

export default CategoryList