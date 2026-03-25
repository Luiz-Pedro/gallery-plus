import type { ComponentProps } from "react";
import Container from "./container";
import Logo from '../assets/images/galeria-plus-full-logo.svg?react';
import { Link } from "react-router";
import cx from 'classnames';
import Button from "./button";
import Divider from "./divider";
import PhotoSearch from "./photos-search";

interface MainHeaderProps extends ComponentProps<typeof Container>{
    
}

export default function MainHeader({className, ...props}: MainHeaderProps){
    return(
        <Container as="header" className={cx("flex justify-between items-center gap-10")} {...props}>
            <Link to="/">
                <Logo className="h-5"/>
            </Link>
            
            <PhotoSearch />
            
            <Divider className="h-10" orientation="vertical"/>

            <div className="flex items-center gap-3">
                <Button> New photo</Button>
                <Button variant="secondary"> Create album</Button>

            </div>
        </Container>
    )
}