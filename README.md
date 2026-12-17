# [Ignite UI for Angular 10.1 新機能] IgxColumnActions を用いた列固定と列非表示

IgxGrid の列の固定と非表示を、グリッドの外に置いた IgxColumnActions の UI から操作するサンプルです。
Ignite UI for Angular 10.1 で追加された IgxColumnActions は、`igxColumnHiding` または `igxColumnPinning` ディレクティブと組み合わせて、グリッドの `grid` プロパティに結び付けて使います。
このサンプルでは、列の非表示用と列の固定用の IgxColumnActions を並べ、列の表示順序 (アルファベット順または表示順) を IgxRadio で切り替えられるようにしています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.1 新機能] IgxColumnActions を用いた列固定と列非表示](https://kb.jp.infragistics.com/?p=4468)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igxColumnHiding` と `igxColumnPinning` を付けた `igx-column-actions` を配置し、`[grid]` で IgxGrid に結び付けています。`columnDisplayOrder` は IgxRadio のクリックで切り替えます。
- [src/app/home/home.ts](src/app/home/home.ts): 必要なコンポーネントとディレクティブをインポートしています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するサンプルデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
