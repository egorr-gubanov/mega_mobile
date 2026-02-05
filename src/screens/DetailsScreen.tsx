import React, { useEffect, useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { NewsStackParamList } from '../navigation/NewsNavigator';
import {
    Container,
    Card,
    Title,
    Description,
    AppButton,
    ButtonText
} from '../components/common/UIComponents';
import { Loader } from '../components/common/Loader';
import { storage } from '../services/storage.service';
import { RUSSIAN_POSTS, Post } from './MainScreen';

type DetailsRouteProp = RouteProp<NewsStackParamList, 'NewsDetails'>;

export const DetailsScreen: React.FC = () => {
    const route = useRoute<DetailsRouteProp>();
    const { id } = route.params;
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPostDetails = async () => {
            setLoading(true);
            // Ищем пост в нашей локальной базе данных
            const foundPost = RUSSIAN_POSTS.find(p => p.id === id);

            if (foundPost) {
                setPost(foundPost);
                await storage.set(`last_viewed_news`, foundPost);
            }

            setLoading(false);
        };

        fetchPostDetails();
    }, [id]);
    if (loading) return <Loader />;
    if (!post) return <Description style={{ textAlign: 'center', marginTop: 20 }}>Новость не найдена</Description>;

    return (
        <Container>
            <Card>
                <Title>{post.title}</Title>
                <Description>{post.body}</Description>
            </Card>
            <AppButton onPress={() => alert('Новость сохранена')}>
                <ButtonText>В закладки</ButtonText>
            </AppButton>
        </Container>
    );
};
