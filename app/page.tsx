import type {Metadata} from 'next';
import {HomeExperience} from './experience';
import TeamFilm from "./TeamFilm";

export const metadata:Metadata={title:"Closing Specialist",description:"Dependable coordination for the work between an opened file and a completed closing. Keep documents, dates, and people aligned while your professionals lead the transaction.",alternates:{canonical:"/"}};
export default function Page(){return <><HomeExperience/>
<TeamFilm page="home" /></>}
