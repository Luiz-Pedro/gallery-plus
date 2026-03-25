import type { ComponentProps } from "react";
import ArrowLeftIcon from '../../../assets/icons/chevron-left.svg?react'
import ArrowRightIcon from '../../../assets/icons/chevron-right.svg?react'
import ButtonIcon from "../../../components/button-icon";
import Skeleton from "../../../components/skeleton";
import Button from "../../../components/button";
import { useNavigate } from "react-router";
import cx from "classnames";

interface PhotoNavigatorProps extends ComponentProps<'div'>{
    previousPhotoId?: string;
    nextPhotoId?: string;
    loading?: boolean;
}

export default function PhotosNavigator({
    previousPhotoId,
    nextPhotoId,
    loading,
    className,
    ...props
}: PhotoNavigatorProps){
    const navigate = useNavigate();

    return(
        <div className={cx("flex gap-2", className)} {...props}>
            {!loading ? (
                <>
                    <ButtonIcon 
                        variant="secondary" 
                        disabled={!previousPhotoId} 
                        icon={ArrowLeftIcon}
                        onClick={()=>{
                            navigate(`/photos/${previousPhotoId}`)
                        }}
                    />
                    <Button 
                        variant="secondary" 
                        disabled={!nextPhotoId} 
                        icon={ArrowRightIcon}
                        onClick={()=>{
                            navigate(`/photos/${nextPhotoId}`)
                        }}
                    >
                        Next photo
                    </Button>
                </>
            ) : (
                <>
                    <Skeleton className="w-10 h-10" />
                    <Skeleton className="w-20 h-10" />
                </>
                
            )}
        </div>
    );
}