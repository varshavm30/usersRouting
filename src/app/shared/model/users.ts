export interface Iusers {
  userName: string//fc
  userId: string//dynamic from BE
  userRole: string////fc
  profileDescription: string////fc
  profileImage: string////fc
  skills: string[]//formarray
  experienceYears: number////fc
  isActive: boolean//
  address: Address//is FG of Two diff FG crrent and permannt
}

export interface Address {//fg of fc
  current: Current////fc
  permanent: Permanent//fc
}

export interface Current {//fG
  city: string////fc input type text
  state: string//fc droupdown select option
  country: string//fc dropdown
  zipcode: string//fc inputtype text
}

export interface Permanent {
  city: string
  state: string
  country: string
  zipcode: string
}