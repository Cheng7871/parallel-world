import {defineStore} from 'pinia';import type {User} from '@supabase/supabase-js';import {supabase} from '../services/supabase';
export const useAuthStore=defineStore('auth',{state:()=>({user:null as User|null,ready:false}),actions:{
async restoreSession(){if(!supabase){this.ready=true;return}const {data}=await supabase.auth.getSession();this.user=data.session?.user??null;this.ready=true;supabase.auth.onAuthStateChange((_e,s)=>{this.user=s?.user??null})},
async signIn(email:string,password:string){if(!supabase)throw new Error('请先配置 Supabase 环境变量。');const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;this.user=data.user},
async signUp(email:string,password:string,nickname:string){if(!supabase)throw new Error('请先配置 Supabase 环境变量。');const {data,error}=await supabase.auth.signUp({email,password,options:{data:{nickname}}});if(error)throw error;this.user=data.user},
async signOut(){if(supabase)await supabase.auth.signOut();this.user=null}
}});