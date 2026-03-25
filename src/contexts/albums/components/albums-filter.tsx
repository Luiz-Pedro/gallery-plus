import type { Album } from "../models/album";
import Text from "../../../components/text";
import Button from "../../../components/button";
import type { ComponentProps } from "react";
import cx from 'classnames';
import Skeleton from "../../../components/skeleton";

interface AlbumsFilterProps extends ComponentProps<"div">{
    albums: Album[];
    loading?: boolean;
}

export default function AlbumsFilter({albums, loading, className, ...props}: AlbumsFilterProps){
    return(
        <div className={cx("flex items-center gap-3.5 overflow-x-auto", className)} {...props}>
            <Text variant="heading-small">Albums</Text>
            <div className="felx gap-3">
                {!loading ? (
                    <>
                    <Button variant="primary" size="sm" className="cursor-pointer">
                        All
                    </Button>
                    {albums.map(album => (
                        <Button key={album.id} variant="ghost" size="sm" className="cursor-pointer">
                            {album.title}
                        </Button>
                    ))}
                    </>
                ) : (
                    Array.from({length: 5}).map((_, index) => 
                        <Skeleton key={`album-button-loading-${index}`} className="w-28 h-7"/>
                    )
                )}
            </div>
        </div>
    );
}
