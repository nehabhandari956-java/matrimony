import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Profile } from '../models/profile';
import url from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor(private http:HttpClient) { }

  getallemps():Observable<Profile[]>
  {
    return this.http.get<Profile[]>(url+"/profile")
  }
  addemp(ad:Profile):Observable<Profile>
  {
    return this.http.post<Profile>(url+"/profile",ad)
  }
  del(id:any):Observable<any>
  {
    return this.http.delete(url+/profile/+id)
  }
  update(id:any,ad:Profile):Observable<Profile>
  {
    return this.http.put<Profile>(url+"/profile/"+id,ad)
  }
  search(id:any):Observable<Profile>
  {
    return this.http.get<Profile>(url+"/profile/"+id)
  }
  searchbyemail(em:any):Observable<Profile>
  {
    return this.http.get<Profile>(url+"/profile/"+em)
  }
}
