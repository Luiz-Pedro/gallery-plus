import Container from "../components/container";
import AlbumsFilter from "../contexts/albums/components/albums-filter";
import PhotosList from "../contexts/photos/components/photos-list";

export default function PageHome(){
    return(
        <Container>
            <AlbumsFilter albums={[]} className="mb-9"/>
            <PhotosList photos={[
                {
                    id: "123",
                    title: "Hello world",
                    imageId: "portrait-tower.png",
                    albums:[
                        {id: "1233", title: "Landscape"},
                        {id: "1242", title: "City"},
                        {id: "1412", title: "Tower"}
                    ]
                }
            ]} />
        </Container>
    )
}