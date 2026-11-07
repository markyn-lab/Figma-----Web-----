import type { ManualRevision } from '../../types/mountain.ts'

// 手動登録台帳。内容を変えるときは既存の版を上書きせず、次の版を追記する。
// 日時は確認作業を行った時点の固定値。ビルドやアクセス時には更新しない。
const recordedAt = '2026-11-05T16:40:35+09:00'
const reviewDueAt = '2026-11-06T16:40:35+09:00'
export const manualRevisions: ManualRevision[] = [
  {
    changeKind: 'added', changeReason: '気象庁の白山ページを読み、山名と発表本文を照合して初回登録。',
    record: {
      id: 'real-hakusan-jma-20150902', revision: 1,
      content: {
        title: '白山：気象庁の噴火予報の発表記録',
        summary: '気象庁の白山ページで噴火警戒レベル1の表示を確認しました。掲載されている噴火予報の発表日時は2015年9月2日13時です。登山道の通行可否はこの情報から判断できません。',
        impact: { kind: 'unknown', reason: '登山道・道路・施設の現在の利用可否は別途確認が必要です。' },
        category: 'volcano', mountainIds: ['hakusan'], areaIds: ['area-hakusan'],
        affectedSections: { kind: 'unknown', reason: 'この発表から登山道の規制区間を特定していません。' },
        restrictionState: 'unknown', importance: { level: 'unassessed', reason: 'サイト独自の重要度を判断する根拠・評価基準が未整備です。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '公式発表日時を登山道の規制開始日時として扱いません。' }, endsAt: { kind: 'unknown', reason: '適用終了日時は確認できません。' } },
        sourceReferences: [{ sourceId: 'jma', url: 'https://www.data.jma.go.jp/vois/data/report/activity_info/313.html', title: '火山活動の状況（白山）', publishedAt: { kind: 'known', value: { precision: 'datetime', value: '2015-09-02T13:00:00+09:00' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '原文の掲載内容を照合した記録です。現地状況の確認や現在の登山可否の保証ではありません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: 'ページ本文の山名「白山」、レベル表示、発表日時を照合。310.htmlは焼岳のため採用していません。気象庁の情報をもとに山歩のすすめが要約しています。' },
    },
  },
  {
    changeKind: 'added', changeReason: '気象庁の御嶽山ページの発表本文と日時を照合して初回登録。',
    record: {
      id: 'real-ontake-jma-20250520', revision: 1,
      content: {
        title: '御嶽山：気象庁の噴火予報の発表記録',
        summary: '気象庁の御嶽山ページで、2025年5月20日11時発表の噴火予報とレベル1の表示を確認しました。自治体の立入規制とは別の情報であり、登山道の規制解除を意味しません。',
        impact: { kind: 'unknown', reason: '王滝口・黒沢口など各登山道の現在の立入可否は、本記録の対象外です。' },
        category: 'volcano', mountainIds: ['ontakesan'], areaIds: ['area-ontake'],
        affectedSections: { kind: 'unknown', reason: '自治体による規制区間は別途確認が必要です。' },
        restrictionState: 'unknown', importance: { level: 'unassessed', reason: '警戒レベルをサイト独自の重要度に自動変換していません。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '発表日時と登山道の規制開始日は別です。' }, endsAt: { kind: 'unknown', reason: '適用終了日時は確認できません。' } },
        sourceReferences: [{ sourceId: 'jma', url: 'https://www.data.jma.go.jp/vois/data/report/activity_info/312.html', title: '火山活動の状況（御嶽山）', publishedAt: { kind: 'known', value: { precision: 'datetime', value: '2025-05-20T11:00:00+09:00' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '掲載された発表を手動で照合しました。自治体の現在の規制状況は確定していません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: '御嶽山のページ本文で発表日時、レベル表示、自治体の規制に従う旨を確認。気象庁の情報をもとに山歩のすすめが要約しています。' },
    },
  },
  {
    changeKind: 'added', changeReason: '山小屋自身の公式ブログの日付と最終営業日の記述を照合して初回登録。',
    record: {
      id: 'real-yari-season-20261103', revision: 1,
      content: {
        title: '槍ヶ岳山荘：2026年シーズン最終営業日の記録',
        summary: '槍ヶ岳山荘の2026年11月3日付公式ブログに、その日が今シーズンの最終営業日である旨の記載を確認しました。翌シーズンの営業予定や現在の臨時対応は確認していません。',
        impact: { kind: 'unknown', reason: '営業終了後の宿泊・緊急対応・テント場の利用条件は、この記録だけでは判断できません。' },
        category: 'hut_campsite', mountainIds: ['yarigatake'], areaIds: ['area-yari'],
        affectedSections: { kind: 'known', value: ['槍ヶ岳山荘（山小屋の営業に関する記録）'] },
        restrictionState: 'not_applicable', importance: { level: 'unassessed', reason: '営業情報を登山道の規制状態や重要度に読み替えていません。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '本記録では営業期間全体を登録していません。' }, endsAt: { kind: 'specified', value: { precision: 'date', value: '2026-11-03' } } },
        sourceReferences: [{ sourceId: 'yarigatake-sanso', url: 'https://www.yarigatake.co.jp/yarigatake/blog/details/19475/', title: '雪の槍ヶ岳、そして営業最終日', publishedAt: { kind: 'known', value: { precision: 'date', value: '2026-11-03' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '過去の日付の公式営業記録を照合しました。現在の営業可否の自動更新ではありません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: '本文の日付と最終営業日の事実のみを独自の文章で記録。写真・本文の転載はしていません。' },
    },
  },
  {
    "changeKind": "added",
    "changeReason": "公式ページ本文の対象・日時・適用範囲を照合して手動登録。",
    "record": {
      "id": "real-hakusan-hirase-20261008",
      "revision": 1,
      "content": {
        "title": "白山・平瀬道：10月8日からの通行再開の発表記録",
        "summary": "環境省は、修復工事とアクセス道の再開を理由に、平瀬道を10月8日から通行再開すると案内しています。これは通行再開の発表記録で、11月時点の積雪・冬期閉鎖・道路の利用可否は確認していません。",
        "impact": {
          "kind": "known",
          "value": "過去の通行再開案内だけで現在の利用可否を判断せず、登山道とアクセス道路の両方を確認してください。"
        },
        "category": "trail",
        "mountainIds": [
          "hakusan"
        ],
        "areaIds": [
          "area-hakusan"
        ],
        "affectedSections": {
          "kind": "known",
          "value": [
            "白山大白川線歩道（平瀬道）"
          ]
        },
        "restrictionState": "unknown",
        "importance": {
          "level": "unassessed",
          "reason": "重要度の独自評価は行っていません。出典の対象・日時を確認してください。"
        },
        "effectivePeriod": {
          "startsAt": {
            "kind": "specified",
            "value": {
              "precision": "date",
              "value": "2026-10-08"
            }
          },
          "endsAt": {
            "kind": "unknown",
            "reason": "現在の冬期閉鎖等は本発表では確認できません。"
          }
        },
        "sourceReferences": [
          {
            "sourceId": "env-chubu",
            "url": "https://chubu.env.go.jp/topics_00304.html",
            "title": "白山国立公園平瀬道の通行止め解除について",
            "publishedAt": {
              "kind": "unknown",
              "reason": "詳細本文に発表日の記載なし。環境省のニュース一覧では2026年10月7日掲載。"
            }
          }
        ],
        "dataKind": "real"
      },
      "verification": {
        "state": "verified",
        "lastAttemptedAt": "2026-11-07T12:45:32+09:00",
        "lastVerifiedAt": "2026-11-07T12:45:32+09:00",
        "note": "公式本文の記載を照合した記録です。現地の確認や対象外の登山道・施設の状況確認ではありません。"
      },
      "siteCreatedAt": "2026-11-07T12:45:32+09:00",
      "siteUpdatedAt": "2026-11-07T12:45:32+09:00",
      "review": {
        "method": "manual",
        "reviewDueAt": "2026-11-08T12:45:32+09:00",
        "monitoring": "manual_only",
        "evidenceNote": "環境省ニュース一覧の2026年10月7日掲載と詳細本文の10月8日（木）の再開案内を照合。開始日は公表された予定であり、実施の追認ではありません。環境省の情報をもとに山歩のすすめが要約。地図・写真は転載していません。"
      }
    }
  },
  {
    "changeKind": "added",
    "changeReason": "公式ページ本文の対象・日時・適用範囲を照合して手動登録。",
    "record": {
      "id": "real-ontake-otaki-20261015",
      "revision": 1,
      "content": {
        "title": "御嶽山・王滝口：入山規制と11月5日以降の規制位置の案内",
        "summary": "王滝村の10月15日更新の案内は、王滝口登山道から登山できないとしています。田の原遥拝所までの通行は11月4日まで、11月5日以降は田の原駐車場で入山規制と記載されています。黒沢口や岐阜県側の登山道には適用範囲を広げていません。",
        "impact": {
          "kind": "known",
          "value": "村の掲載内容では王滝口からの登山はできません。規制位置変更の現地実施や、その後の変更は別途確認が必要です。"
        },
        "category": "trail",
        "mountainIds": [
          "ontakesan"
        ],
        "areaIds": [
          "area-ontake"
        ],
        "affectedSections": {
          "kind": "known",
          "value": [
            "御嶽山王滝口登山道",
            "田の原駐車場（11月5日以降の規制位置として公表）"
          ]
        },
        "restrictionState": "active",
        "importance": {
          "level": "unassessed",
          "reason": "重要度の独自評価は行っていません。出典の対象・日時を確認してください。"
        },
        "effectivePeriod": {
          "startsAt": {
            "kind": "unknown",
            "reason": "入山規制そのものの開始日は本文から特定できません。11月5日は規制位置の変更案内です。"
          },
          "endsAt": {
            "kind": "unknown",
            "reason": "解除日は確認できません。"
          }
        },
        "sourceReferences": [
          {
            "sourceId": "otaki-village",
            "url": "https://www.vill.otaki.nagano.jp/bousai/funka_information.html",
            "title": "御嶽山に関する情報",
            "publishedAt": {
              "kind": "unknown",
              "reason": "R8.10.15はページ更新日・規制案内の基準日。初回発表日は不明。"
            }
          }
        ],
        "dataKind": "real"
      },
      "verification": {
        "state": "verified",
        "lastAttemptedAt": "2026-11-07T12:45:32+09:00",
        "lastVerifiedAt": "2026-11-07T12:45:32+09:00",
        "note": "公式本文の記載を照合した記録です。現地の確認や対象外の登山道・施設の状況確認ではありません。"
      },
      "siteCreatedAt": "2026-11-07T12:45:32+09:00",
      "siteUpdatedAt": "2026-11-07T12:45:32+09:00",
      "review": {
        "method": "manual",
        "reviewDueAt": "2026-11-08T12:45:32+09:00",
        "monitoring": "manual_only",
        "evidenceNote": "村公式本文のR8.10.15、王滝口の入山規制、11月5日以降の規制位置を照合。更新日を発表日に流用していません。王滝村の情報をもとに山歩のすすめが要約。ローカル確認用で、公開前に個別URLへのリンク条件・連絡を確認する必要があります。"
      }
    }
  },
  {
    "changeKind": "added",
    "changeReason": "公式ページ本文の対象・日時・適用範囲を照合して手動登録。",
    "record": {
      "id": "real-yari-snow-20261103",
      "revision": 1,
      "content": {
        "title": "槍ヶ岳：11月3日付の積雪・滑落事故に関する記録",
        "summary": "槍ヶ岳山荘の11月3日付記事には、10月末からの降雪と、11月2日に山頂から下山中の滑落事故があった旨が記載されています。当時の状況の記録であり、現在の積雪量や通行可否を示すものではありません。",
        "impact": {
          "kind": "known",
          "value": "雪のある時期の登山に関する注意の記録です。現在の積雪や必要な装備を、この過去記事だけで判断できません。"
        },
        "category": "snow_hazard",
        "mountainIds": [
          "yarigatake"
        ],
        "areaIds": [
          "area-yari"
        ],
        "affectedSections": {
          "kind": "known",
          "value": [
            "槍ヶ岳山頂からの下山区間（記事では詳細位置は不明）"
          ]
        },
        "restrictionState": "unknown",
        "importance": {
          "level": "unassessed",
          "reason": "重要度の独自評価は行っていません。出典の対象・日時を確認してください。"
        },
        "effectivePeriod": {
          "startsAt": {
            "kind": "unknown",
            "reason": "降雪開始は10月30日頃との記述。危険情報の適用開始日は未特定。"
          },
          "endsAt": {
            "kind": "unknown",
            "reason": "積雪・危険状況の終了日は不明です。"
          }
        },
        "sourceReferences": [
          {
            "sourceId": "yarigatake-sanso",
            "url": "https://www.yarigatake.co.jp/yarigatake/blog/details/19475/",
            "title": "雪の槍ヶ岳、そして営業最終日",
            "publishedAt": {
              "kind": "known",
              "value": {
                "precision": "date",
                "value": "2026-11-03"
              }
            }
          }
        ],
        "dataKind": "real"
      },
      "verification": {
        "state": "verified",
        "lastAttemptedAt": "2026-11-07T12:45:32+09:00",
        "lastVerifiedAt": "2026-11-07T12:45:32+09:00",
        "note": "公式本文の記載を照合した記録です。現地の確認や対象外の登山道・施設の状況確認ではありません。"
      },
      "siteCreatedAt": "2026-11-07T12:45:32+09:00",
      "siteUpdatedAt": "2026-11-07T12:45:32+09:00",
      "review": {
        "method": "manual",
        "reviewDueAt": "2026-11-08T12:45:32+09:00",
        "monitoring": "manual_only",
        "evidenceNote": "記事の日付、降雪、山頂から下山中の滑落の記述を照合。槍ヶ岳山荘の情報をもとに山歩のすすめが要約。個人の負傷詳細・写真・体験談は転載せず、営業終了の記録とは異なる積雪・危険情報として登録。"
      }
    }
  },
  {
    "changeKind": "added",
    "changeReason": "公式ページ本文の対象・日時・適用範囲を照合して手動登録。",
    "record": {
      "id": "real-yari-kamikochi-winter-20261115",
      "revision": 1,
      "content": {
        "title": "上高地方面へのアクセス：上高地公園線の冬期通行止め予定",
        "summary": "長野県松本建設事務所の11月4日現在の予定表では、上高地公園線の国道158号分岐から上高地までが、11月15日19時から翌年4月17日7時まで冬期通行止め予定です。気象等で期間が変わる場合があります。槍ヶ岳への上高地方面のアクセスに関する情報で、他の登山口は対象外です。",
        "impact": {
          "kind": "known",
          "value": "上高地方面からの入山・下山計画に関係する道路の予定です。バスの運行や歩行者の利用条件は別途確認してください。"
        },
        "category": "forest_road_access",
        "mountainIds": [
          "yarigatake"
        ],
        "areaIds": [
          "area-yari"
        ],
        "affectedSections": {
          "kind": "known",
          "value": [
            "県道24号上高地公園線：国道158号分岐～松本市安曇上高地"
          ]
        },
        "restrictionState": "scheduled",
        "importance": {
          "level": "unassessed",
          "reason": "重要度の独自評価は行っていません。出典の対象・日時を確認してください。"
        },
        "effectivePeriod": {
          "startsAt": {
            "kind": "specified",
            "value": {
              "precision": "datetime",
              "value": "2026-11-15T19:00:00+09:00"
            }
          },
          "endsAt": {
            "kind": "specified",
            "value": {
              "precision": "datetime",
              "value": "2027-04-17T07:00:00+09:00"
            }
          }
        },
        "sourceReferences": [
          {
            "sourceId": "nagano-matsuken",
            "url": "https://www.pref.nagano.lg.jp/matsuken/doro/kotsu/",
            "title": "交通規制情報／松本建設事務所",
            "publishedAt": {
              "kind": "unknown",
              "reason": "2026年11月4日はページ更新日と冬期予定表の基準日。初回発表日は不明。"
            }
          }
        ],
        "dataKind": "real"
      },
      "verification": {
        "state": "verified",
        "lastAttemptedAt": "2026-11-07T12:45:32+09:00",
        "lastVerifiedAt": "2026-11-07T12:45:32+09:00",
        "note": "公式本文の記載を照合した記録です。現地の確認や対象外の登山道・施設の状況確認ではありません。"
      },
      "siteCreatedAt": "2026-11-07T12:45:32+09:00",
      "siteUpdatedAt": "2026-11-07T12:45:32+09:00",
      "review": {
        "method": "manual",
        "reviewDueAt": "2026-11-08T12:45:32+09:00",
        "monitoring": "manual_only",
        "evidenceNote": "冬期予定表（令和8年11月4日現在）の上高地公園線の行を照合。開始・終了は予定日時で、経過しても実施・解除済みとは自動判定しません。長野県の情報をもとに山歩のすすめが要約。画像・表の転載はしていません。"
      }
    }
  },
]
