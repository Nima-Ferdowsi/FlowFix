export interface ReviewData {
  stars: number;
  time: string;
  text: string;
  name: string;
  tag: string;
  tagColor: string;
  src: string;
}

export const initialReviews: ReviewData[] = [
  {
    stars: 5,
    time: '2 days ago',
    text: '"Incredible responsiveness. Had a burst pipe at 3 AM and their technician, David, was here within half an hour. Professional, clean, and fixed it perfectly. Truly a life saver!"',
    name: 'Mark J.',
    tag: 'Emergency Repair',
    tagColor: 'text-tertiary',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD9TQYw9usxHB0N0uT3gwpKJAY6uGRmWHuSiuP3-HzCnqLPWjiYQXAeX9ddlTpueeInHSP5QASXyMvxpRkoN08b0iJ5GyUb8l1ivTj1Klou0BIgRNVsQDD9xn6NsZTRp68Ka0Ysp9Vus7PdZpev9BlIVwuR9OpKg_rou79T5NT7RWM33cQJCWtkcWEXs1CqBJlvVszgnrGAEc3JPjIVo-8u_Ks_cXP4LgKWeWeInvufZtYia2aBKRJvKX7WgvxWAxOqbJCTS_-dko',
  },
  {
    stars: 5,
    time: '1 week ago',
    text: '"The installation of our new smart water heater was flawless. The FlowFix team took the time to explain the app integration and ensured everything was up to code. Highly recommend for modern upgrades!"',
    name: 'Elena R.',
    tag: 'Smart Installation',
    tagColor: 'text-primary',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPvrkEYPjl2rdW8I_20PinbXNs7PHQKGxzxemdhA_6GEPrD3U0BC6K75r695AXOFMwep3V2Tb0i8QvxXoPL1gecG3DAddbIX39-d2lt_ONoM4MSsR2u6I5mha-jaZnenaSEZQroKIC3zM-qwvHdvAbq5rA08oitDIPoe2jMGxAxZ8WxZWY80NpT3CYDOoTyuIQZDDZ2kX-Pffz8mRE5xmdGXsN7paDNy0yDipJq4qfGgsxjH6thyKgiz4W_iZrMk18dhZVGf3SJmQ',
  },
  {
    stars: 5,
    time: '2 weeks ago',
    text: '"Very thorough inspection of our older home\'s piping. They found a slow leak we didn\'t know about and saved us thousands in potential water damage. Transparent pricing and very respectful of our space."',
    name: 'Tom B.',
    tag: 'Maintenance',
    tagColor: 'text-secondary',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnRQKUbi7P4PRJnBRb2ikv33OknfVGpMI3Pb7M-NR5jVlF7PSrwvDx-e0eCxsGSYuLe7kk5-3qPyApk1F6y2n4U36u8tsmoPL_u0c6rGkBnE-jKw9iVtjxyUMtKZ0VF0bWOwZuZuWZ6Vl33hS6TSkhZX-yeETHXlLi14_0kSYafqPwslfkifnMPbsrDcj-jF14Xt_Uu0c2S35ghjsgaSVwDCR1IekWFRuo3avOsgJ2HTDSHo09pXj410DRZDLWKJsFeM57xW0chJI',
  },
  {
    stars: 4,
    time: '3 weeks ago',
    text: '"Great service for a kitchen sink replacement. Professional and efficient. Only giving 4 stars because they had to reschedule the first appointment, but they made up for it with a discount."',
    name: 'Sarah K.',
    tag: 'Kitchen Plumbing',
    tagColor: 'text-on-secondary-container',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTHlLwEBPrh-pcR55v60eJD-MKenoyax9Q6atf0eqv1WJWz_qUN-Xqk23e78I7mH-7G6lJaZajGt3qRKCfmc7XrVKDfdLPMTwyvbr3CRko-WGXD1W57SmDanQp8qxRn4-wn71hn4BY1VnL3KyQvwtfgKEyk63du83SOyEIeREZVioIs_rXBvW-acmgl2d5inKSIWbQT9XEK8YmKro-kgqfs1hfIdHB30xocgSgZx4R4bdE6EUXli4kdJJoW2slKXTjQppQerr5IGY',
  },
  {
    stars: 5,
    time: '1 month ago',
    text: '"The most professional plumbers I\'ve dealt with. They used shoe covers and cleaned up everything after the drain cleaning. No hidden fees, just honest work."',
    name: 'Alex M.',
    tag: 'Drain Service',
    tagColor: 'text-primary',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCq4fSbK47EmSscPzIj_yEbgIrS5BxvBPcmec59qblKOxQtNufoF93JT0tEipa78BILQZN_tcpUThW8Kgw70NDz9TnhQSs4uxJaHp4azLIwcukLIQ2pNeRpkncqkX7CcYSbsFpy2CZV_4SlrsdmdOuio4KsA9MIpEPB9_ql1BOxriJ54UTyfVlWDlBuNjGKicSdaMnGKLUCH_aUUCbo3bU-zyqgi0qzyEsToUKAwsD3fTblCrVH5oDnMKYMEczNl45YnG2EsL-jyDo',
  },
];

export const tagColors = ['text-primary', 'text-tertiary', 'text-secondary', 'text-on-secondary-container'];
