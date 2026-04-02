import type { ComponentProps } from "react";
import Container from "./container";
import Logo from '../assets/images/galeria-plus-full-logo.svg?react';
import { Link, useLocation } from "react-router";
import cx from 'classnames';
import Button from "./button";
import Divider from "./divider";
import PhotoSearch from "./photos-search";
import PhotoNewDialog from "../contexts/photos/components/photo-new-dialog";
import AlbumNewDialog from "../contexts/albums/components/album-new-dialog";

interface MainHeaderProps extends ComponentProps<typeof Container>{
    
}

export default function MainHeader({className, ...props}: MainHeaderProps){
    const { pathname } = useLocation();
    return(
        <Container as="header" className={cx("flex justify-between items-center gap-10", className)} {...props}>
            <Link to="/">
                <Logo className="h-5"/>
            </Link>
            
            {pathname === '/' && (
            <>
                <PhotoSearch />
                <Divider className="h-10" orientation="vertical"/>
            </>
            )}
           
            
            <div className="flex items-center gap-3">
                <PhotoNewDialog trigger={<Button> New photo</Button>}/>
                <AlbumNewDialog trigger={<Button variant="secondary">Create album</Button>}/>
            </div>
        </Container>
    )
}