import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setFavourites } from './features/favourites/favouritesSlice';

function FavouritesPersistence() {
    
    const dispatch = useDispatch();
    const [ hydrated, setHydrated ] = useState( false );
    const favouriteItems = useSelector( state => state.favourites.items );

    useEffect( () => {

        try {

            const savedfavourites = localStorage.getItem( 'guest-favourites' );

            if ( savedfavourites ) {

                const parsedArray = JSON.parse( savedfavourites );

                if ( Array.isArray( parsedArray ) ) {
                    dispatch( setFavourites( parsedArray ) );
                }

            }

        } catch ( err ) {
            console.log( `Error: ${ err }` )
        } finally {
            setHydrated( true );
        }

    }, [ dispatch ] );



    useEffect( () => {

        if ( !hydrated ) return;

        localStorage.setItem(
            "guest-favourites",
            JSON.stringify(favouriteItems)
        )

    }, [ favouriteItems, hydrated ] );

    return null;
}

export default FavouritesPersistence;