'use client';
import {useEffect,useState} from 'react';
import {emptySettings,type Settings} from '../site-settings';
export function useSiteSettings(){const [settings,setSettings]=useState<Settings>(emptySettings);useEffect(()=>{let active=true;fetch('/api/site-settings',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(j=>{if(active)setSettings(j.settings??{})}).catch(()=>{});return()=>{active=false}},[]);return settings;}
