import type {Metadata} from 'next';
import {ServicesExperience} from '../experience.directory';
import TeamFilm from "../TeamFilm";

export const metadata:Metadata={title:"Services",description:"Dependable coordination for the work between an opened file and a completed closing. Keep documents, dates, and people aligned while your professionals lead the transaction.",alternates:{canonical:"/services"}};
export default function Page(){return <><ServicesExperience/>
<TeamFilm page="services" /></>}
