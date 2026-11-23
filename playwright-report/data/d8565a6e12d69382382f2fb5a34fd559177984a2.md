# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_delete_file.spec.js >> Fitur 6: Penghapusan Berkas & Pembersihan Disk >> TC-DEL-02 [SECURITY]: Aksi penghapusan berkas harus dilindungi dari serangan CSRF via HTTP GET
- Location: tests\06_delete_file.spec.js:46:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 405
Received: 200
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - navigation [ref=f4e2]:
    - generic [ref=f4e3]:
      - link " Pria Surabaya's Secure File Sharing" [ref=f4e4] [cursor=pointer]:
        - /url: http://127.0.0.1:8000/dashboard
        - generic [ref=f4e5]: 
        - text: Pria Surabaya's Secure File Sharing
      - generic [ref=f4e6]:
        - list [ref=f4e7]:
          - listitem [ref=f4e8]:
            - link " Dashboard" [ref=f4e9] [cursor=pointer]:
              - /url: http://127.0.0.1:8000/dashboard
              - generic [ref=f4e10]: 
              - text: Dashboard
          - listitem [ref=f4e11]:
            - link " Upload" [ref=f4e12] [cursor=pointer]:
              - /url: http://127.0.0.1:8000/filehandler/upload
              - generic [ref=f4e13]: 
              - text: Upload
        - list [ref=f4e14]:
          - listitem [ref=f4e15]:
            - link " User Pengguna\\ user" [ref=f4e16] [cursor=pointer]:
              - /url: "#"
              - generic [ref=f4e17]: 
              - text: User Pengguna\
              - generic [ref=f4e18]: user
            - text: 
  - generic [ref=f4e19]:
    - generic [ref=f4e21]:
      - heading " Selamat datang, User Pengguna!" [level=4] [ref=f4e22]:
        - generic [ref=f4e23]: 
        - text: Selamat datang, User Pengguna!
      - generic [ref=f4e24]:
        - link " Export PDF" [ref=f4e25] [cursor=pointer]:
          - /url: http://127.0.0.1:8000/report/exportPdf
          - generic [ref=f4e26]: 
          - text: Export PDF
        - link " Upload File" [ref=f4e27] [cursor=pointer]:
          - /url: http://127.0.0.1:8000/filehandler/upload
          - generic [ref=f4e28]: 
          - text: Upload File
    - generic [ref=f4e29]:
      - generic [ref=f4e31]:
        - generic [ref=f4e32]: 
        - heading "Total FIle" [level=5] [ref=f4e33]
        - heading "26" [level=2] [ref=f4e34]
      - generic [ref=f4e36]:
        - generic [ref=f4e37]: 
        - heading "Terenkripsi" [level=5] [ref=f4e38]
        - heading "26" [level=2] [ref=f4e39]
      - generic [ref=f4e41]:
        - generic [ref=f4e42]: 
        - heading "Storage" [level=5] [ref=f4e43]
        - heading [level=2]
        - text: 2.5KB
    - generic [ref=f4e44]:
      - heading " File Saya" [level=5] [ref=f4e45]:
        - generic [ref=f4e46]: 
        - text: File Saya
      - table [ref=f4e48]:
        - rowgroup [ref=f4e49]:
          - row [ref=f4e50]:
            - columnheader "#" [ref=f4e51]
            - columnheader "Nama File" [ref=f4e52]
            - columnheader "Hash SHA-256" [ref=f4e53]
            - columnheader "Tanggal Upload" [ref=f4e54]
            - columnheader "Aksi" [ref=f4e55]
        - rowgroup [ref=f4e56]:
          - row [ref=f4e57]:
            - cell "1" [ref=f4e58]
            - cell " sample_doc.txt e455a9a156e273b4a0f96dee890bd636_1795455587.enc" [ref=f4e59]:
              - generic [ref=f4e60]: 
              - text: sample_doc.txt e455a9a156e273b4a0f96dee890bd636_1795455587.enc
            - cell [ref=f4e61]:
              - code [ref=f4e62]: 3fe51f0da3384ea23c04...
            - cell "2026-11-24 00:39:47" [ref=f4e63]
            - cell [ref=f4e64]:
              - link "" [ref=f4e65] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/48
              - link "" [ref=f4e67] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/48
              - link "" [ref=f4e69] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/48
          - row [ref=f4e71]:
            - cell "2" [ref=f4e72]
            - cell " sample_doc.txt a08e55406b9b3f8add88e414037a18ba_1795455586.enc" [ref=f4e73]:
              - generic [ref=f4e74]: 
              - text: sample_doc.txt a08e55406b9b3f8add88e414037a18ba_1795455586.enc
            - cell [ref=f4e75]:
              - code [ref=f4e76]: a32e6f400cd3f63f2d65...
            - cell "2026-11-24 00:39:46" [ref=f4e77]
            - cell [ref=f4e78]:
              - link "" [ref=f4e79] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/47
              - link "" [ref=f4e81] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/47
              - link "" [ref=f4e83] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/47
          - row [ref=f4e85]:
            - cell "3" [ref=f4e86]
            - cell " sample_doc.txt 3a0f13a2b06b1e698b9191f3a7bbd598_1795455585.enc" [ref=f4e87]:
              - generic [ref=f4e88]: 
              - text: sample_doc.txt 3a0f13a2b06b1e698b9191f3a7bbd598_1795455585.enc
            - cell [ref=f4e89]:
              - code [ref=f4e90]: eab3cdf0a2b26d40a47b...
            - cell "2026-11-24 00:39:45" [ref=f4e91]
            - cell [ref=f4e92]:
              - link "" [ref=f4e93] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/46
              - link "" [ref=f4e95] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/46
              - link "" [ref=f4e97] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/46
          - row [ref=f4e99]:
            - cell "4" [ref=f4e100]
            - cell " sample_doc.txt 065637203f19fa2f13ca63d7bb966841_1795455583.enc" [ref=f4e101]:
              - generic [ref=f4e102]: 
              - text: sample_doc.txt 065637203f19fa2f13ca63d7bb966841_1795455583.enc
            - cell [ref=f4e103]:
              - code [ref=f4e104]: e1bc4e9b171d19617544...
            - cell "2026-11-24 00:39:43" [ref=f4e105]
            - cell [ref=f4e106]:
              - link "" [ref=f4e107] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/45
              - link "" [ref=f4e109] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/45
              - link "" [ref=f4e111] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/45
          - row [ref=f4e113]:
            - cell "5" [ref=f4e114]
            - cell " exploit_test.phtml c39662f85b28aa5182d0bfa2421d565a_1795455578.enc" [ref=f4e115]:
              - generic [ref=f4e116]: 
              - text: exploit_test.phtml c39662f85b28aa5182d0bfa2421d565a_1795455578.enc
            - cell [ref=f4e117]:
              - code [ref=f4e118]: 6d6f6affb1aa24b9f66d...
            - cell "2026-11-24 00:39:38" [ref=f4e119]
            - cell [ref=f4e120]:
              - link "" [ref=f4e121] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/44
              - link "" [ref=f4e123] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/44
              - link "" [ref=f4e125] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/44
          - row [ref=f4e127]:
            - cell "6" [ref=f4e128]
            - cell " sample_doc.txt 2f2cb04628f8a9a297b5a0cb35b8df92_1795455576.enc" [ref=f4e129]:
              - generic [ref=f4e130]: 
              - text: sample_doc.txt 2f2cb04628f8a9a297b5a0cb35b8df92_1795455576.enc
            - cell [ref=f4e131]:
              - code [ref=f4e132]: 48a440b488f3cde76bb1...
            - cell "2026-11-24 00:39:36" [ref=f4e133]
            - cell [ref=f4e134]:
              - link "" [ref=f4e135] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/43
              - link "" [ref=f4e137] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/43
              - link "" [ref=f4e139] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/43
          - row [ref=f4e141]:
            - cell "7" [ref=f4e142]
            - cell " sample_doc.txt 442c2f8cf0bd2c1c818d13470eb0e485_1795455543.enc" [ref=f4e143]:
              - generic [ref=f4e144]: 
              - text: sample_doc.txt 442c2f8cf0bd2c1c818d13470eb0e485_1795455543.enc
            - cell [ref=f4e145]:
              - code [ref=f4e146]: 63e291e4ceb8aa75ebfe...
            - cell "2026-11-24 00:39:03" [ref=f4e147]
            - cell [ref=f4e148]:
              - link "" [ref=f4e149] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/42
              - link "" [ref=f4e151] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/42
              - link "" [ref=f4e153] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/42
          - row [ref=f4e155]:
            - cell "8" [ref=f4e156]
            - cell " sample_doc.txt f84aaf1016de773459f2f1c69285f5aa_1795455542.enc" [ref=f4e157]:
              - generic [ref=f4e158]: 
              - text: sample_doc.txt f84aaf1016de773459f2f1c69285f5aa_1795455542.enc
            - cell [ref=f4e159]:
              - code [ref=f4e160]: 2239eeaf99d5741d7c84...
            - cell "2026-11-24 00:39:02" [ref=f4e161]
            - cell [ref=f4e162]:
              - link "" [ref=f4e163] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/41
              - link "" [ref=f4e165] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/41
              - link "" [ref=f4e167] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/41
          - row [ref=f4e169]:
            - cell "9" [ref=f4e170]
            - cell " sample_doc.txt ee208f15b0cbbb4e7316025a46cdba96_1795455506.enc" [ref=f4e171]:
              - generic [ref=f4e172]: 
              - text: sample_doc.txt ee208f15b0cbbb4e7316025a46cdba96_1795455506.enc
            - cell [ref=f4e173]:
              - code [ref=f4e174]: 23db8a77caa054c6387b...
            - cell "2026-11-24 00:38:26" [ref=f4e175]
            - cell [ref=f4e176]:
              - link "" [ref=f4e177] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/38
              - link "" [ref=f4e179] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/38
              - link "" [ref=f4e181] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/38
          - row [ref=f4e183]:
            - cell "10" [ref=f4e184]
            - cell " sample_doc.txt dfc8aa5cb987fedd144c8415e1119d77_1795455504.enc" [ref=f4e185]:
              - generic [ref=f4e186]: 
              - text: sample_doc.txt dfc8aa5cb987fedd144c8415e1119d77_1795455504.enc
            - cell [ref=f4e187]:
              - code [ref=f4e188]: bb4674c7fc374e434e66...
            - cell "2026-11-24 00:38:24" [ref=f4e189]
            - cell [ref=f4e190]:
              - link "" [ref=f4e191] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/37
              - link "" [ref=f4e193] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/37
              - link "" [ref=f4e195] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/37
          - row [ref=f4e197]:
            - cell "11" [ref=f4e198]
            - cell " sample_doc.txt 80b407eaf4d72ae73e71e78e0fb15778_1795455268.enc" [ref=f4e199]:
              - generic [ref=f4e200]: 
              - text: sample_doc.txt 80b407eaf4d72ae73e71e78e0fb15778_1795455268.enc
            - cell [ref=f4e201]:
              - code [ref=f4e202]: 7796bdfa7e500541c555...
            - cell "2026-11-24 00:34:28" [ref=f4e203]
            - cell [ref=f4e204]:
              - link "" [ref=f4e205] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/36
              - link "" [ref=f4e207] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/36
              - link "" [ref=f4e209] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/36
          - row [ref=f4e211]:
            - cell "12" [ref=f4e212]
            - cell " sample_doc.txt 4df74296e29ef65fbf58bad7a4f515c6_1795455237.enc" [ref=f4e213]:
              - generic [ref=f4e214]: 
              - text: sample_doc.txt 4df74296e29ef65fbf58bad7a4f515c6_1795455237.enc
            - cell [ref=f4e215]:
              - code [ref=f4e216]: 8efadeb6927f2a19ed46...
            - cell "2026-11-24 00:33:57" [ref=f4e217]
            - cell [ref=f4e218]:
              - link "" [ref=f4e219] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/35
              - link "" [ref=f4e221] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/35
              - link "" [ref=f4e223] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/35
          - row [ref=f4e225]:
            - cell "13" [ref=f4e226]
            - cell " sample_doc.txt 195712e41f0bfd6c14b5631df74c3144_1795455189.enc" [ref=f4e227]:
              - generic [ref=f4e228]: 
              - text: sample_doc.txt 195712e41f0bfd6c14b5631df74c3144_1795455189.enc
            - cell [ref=f4e229]:
              - code [ref=f4e230]: af52473b7bba502cbe9a...
            - cell "2026-11-24 00:33:09" [ref=f4e231]
            - cell [ref=f4e232]:
              - link "" [ref=f4e233] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/34
              - link "" [ref=f4e235] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/34
              - link "" [ref=f4e237] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/34
          - row [ref=f4e239]:
            - cell "14" [ref=f4e240]
            - cell " sample_doc.txt 1d8f593d7d411773a8d89abee3ca71f4_1795455182.enc" [ref=f4e241]:
              - generic [ref=f4e242]: 
              - text: sample_doc.txt 1d8f593d7d411773a8d89abee3ca71f4_1795455182.enc
            - cell [ref=f4e243]:
              - code [ref=f4e244]: ad26dceaaf903463f6c2...
            - cell "2026-11-24 00:33:02" [ref=f4e245]
            - cell [ref=f4e246]:
              - link "" [ref=f4e247] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/33
              - link "" [ref=f4e249] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/33
              - link "" [ref=f4e251] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/33
          - row [ref=f4e253]:
            - cell "15" [ref=f4e254]
            - cell " sample_doc.txt 27d28c0919db01e2b437b43bdebb90fd_1795455129.enc" [ref=f4e255]:
              - generic [ref=f4e256]: 
              - text: sample_doc.txt 27d28c0919db01e2b437b43bdebb90fd_1795455129.enc
            - cell [ref=f4e257]:
              - code [ref=f4e258]: 5bf752972e16c9766e5c...
            - cell "2026-11-24 00:32:09" [ref=f4e259]
            - cell [ref=f4e260]:
              - link "" [ref=f4e261] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/32
              - link "" [ref=f4e263] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/32
              - link "" [ref=f4e265] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/32
          - row [ref=f4e267]:
            - cell "16" [ref=f4e268]
            - cell " sample_doc.txt 6bf16f300aa73da155aaf774f905b79a_1795455127.enc" [ref=f4e269]:
              - generic [ref=f4e270]: 
              - text: sample_doc.txt 6bf16f300aa73da155aaf774f905b79a_1795455127.enc
            - cell [ref=f4e271]:
              - code [ref=f4e272]: e8b7e532e20b9c56ae59...
            - cell "2026-11-24 00:32:07" [ref=f4e273]
            - cell [ref=f4e274]:
              - link "" [ref=f4e275] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/31
              - link "" [ref=f4e277] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/31
              - link "" [ref=f4e279] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/31
          - row [ref=f4e281]:
            - cell "17" [ref=f4e282]
            - cell " sample_doc.txt 07552502357d823251efcfbb66447784_1795455093.enc" [ref=f4e283]:
              - generic [ref=f4e284]: 
              - text: sample_doc.txt 07552502357d823251efcfbb66447784_1795455093.enc
            - cell [ref=f4e285]:
              - code [ref=f4e286]: 82afaf6f1228d6c8c594...
            - cell "2026-11-24 00:31:33" [ref=f4e287]
            - cell [ref=f4e288]:
              - link "" [ref=f4e289] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/28
              - link "" [ref=f4e291] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/28
              - link "" [ref=f4e293] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/28
          - row [ref=f4e295]:
            - cell "18" [ref=f4e296]
            - cell " sample_doc.txt ec3fa5b51765e7caa8997e5c9ae566f6_1795455086.enc" [ref=f4e297]:
              - generic [ref=f4e298]: 
              - text: sample_doc.txt ec3fa5b51765e7caa8997e5c9ae566f6_1795455086.enc
            - cell [ref=f4e299]:
              - code [ref=f4e300]: 64953d19f46c40d75f92...
            - cell "2026-11-24 00:31:26" [ref=f4e301]
            - cell [ref=f4e302]:
              - link "" [ref=f4e303] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/27
              - link "" [ref=f4e305] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/27
              - link "" [ref=f4e307] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/27
          - row [ref=f4e309]:
            - cell "19" [ref=f4e310]
            - cell " sample_doc.txt b209a31f2ee2898ab3bfea91e1d20fcc_1795455085.enc" [ref=f4e311]:
              - generic [ref=f4e312]: 
              - text: sample_doc.txt b209a31f2ee2898ab3bfea91e1d20fcc_1795455085.enc
            - cell [ref=f4e313]:
              - code [ref=f4e314]: 189d90395d79d58a3d66...
            - cell "2026-11-24 00:31:25" [ref=f4e315]
            - cell [ref=f4e316]:
              - link "" [ref=f4e317] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/26
              - link "" [ref=f4e319] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/26
              - link "" [ref=f4e321] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/26
          - row [ref=f4e323]:
            - cell "20" [ref=f4e324]
            - cell " sample_doc.txt 7e590fce58e40c7e729b8fb08fc92945_1795455083.enc" [ref=f4e325]:
              - generic [ref=f4e326]: 
              - text: sample_doc.txt 7e590fce58e40c7e729b8fb08fc92945_1795455083.enc
            - cell [ref=f4e327]:
              - code [ref=f4e328]: 25f810a9cb00032500b4...
            - cell "2026-11-24 00:31:23" [ref=f4e329]
            - cell [ref=f4e330]:
              - link "" [ref=f4e331] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/25
              - link "" [ref=f4e333] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/25
              - link "" [ref=f4e335] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/25
          - row [ref=f4e337]:
            - cell "21" [ref=f4e338]
            - cell " exploit_test.phtml 67c620883f49a1b13938c2800953a6a7_1795455078.enc" [ref=f4e339]:
              - generic [ref=f4e340]: 
              - text: exploit_test.phtml 67c620883f49a1b13938c2800953a6a7_1795455078.enc
            - cell [ref=f4e341]:
              - code [ref=f4e342]: 632fad525b535a6884a1...
            - cell "2026-11-24 00:31:18" [ref=f4e343]
            - cell [ref=f4e344]:
              - link "" [ref=f4e345] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/24
              - link "" [ref=f4e347] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/24
              - link "" [ref=f4e349] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/24
          - row [ref=f4e351]:
            - cell "22" [ref=f4e352]
            - cell " sample_doc.txt 6353454ed46341fc62a978d0181dec65_1795455076.enc" [ref=f4e353]:
              - generic [ref=f4e354]: 
              - text: sample_doc.txt 6353454ed46341fc62a978d0181dec65_1795455076.enc
            - cell [ref=f4e355]:
              - code [ref=f4e356]: 01cd63634da0c6c66c17...
            - cell "2026-11-24 00:31:16" [ref=f4e357]
            - cell [ref=f4e358]:
              - link "" [ref=f4e359] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/23
              - link "" [ref=f4e361] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/23
              - link "" [ref=f4e363] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/23
          - row [ref=f4e365]:
            - cell "23" [ref=f4e366]
            - cell " sample_doc.txt 8a003b7bb87a6b4e332340308588027e_1795454982.enc" [ref=f4e367]:
              - generic [ref=f4e368]: 
              - text: sample_doc.txt 8a003b7bb87a6b4e332340308588027e_1795454982.enc
            - cell [ref=f4e369]:
              - code [ref=f4e370]: 0bc598b7d740c9c5ae16...
            - cell "2026-11-24 00:29:42" [ref=f4e371]
            - cell [ref=f4e372]:
              - link "" [ref=f4e373] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/22
              - link "" [ref=f4e375] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/22
              - link "" [ref=f4e377] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/22
          - row [ref=f4e379]:
            - cell "24" [ref=f4e380]
            - cell " sample_doc.txt 01d25b25e54d6a5bb4024f63d11beb05_1795454951.enc" [ref=f4e381]:
              - generic [ref=f4e382]: 
              - text: sample_doc.txt 01d25b25e54d6a5bb4024f63d11beb05_1795454951.enc
            - cell [ref=f4e383]:
              - code [ref=f4e384]: 1d2869628c138043cbb5...
            - cell "2026-11-24 00:29:11" [ref=f4e385]
            - cell [ref=f4e386]:
              - link "" [ref=f4e387] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/21
              - link "" [ref=f4e389] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/21
              - link "" [ref=f4e391] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/21
          - row [ref=f4e393]:
            - cell "25" [ref=f4e394]
            - cell " exploit_test.phtml a2e040f753162af17372692c2e2ccb58_1795454930.enc" [ref=f4e395]:
              - generic [ref=f4e396]: 
              - text: exploit_test.phtml a2e040f753162af17372692c2e2ccb58_1795454930.enc
            - cell [ref=f4e397]:
              - code [ref=f4e398]: c75573da0f76defb99c3...
            - cell "2026-11-24 00:28:50" [ref=f4e399]
            - cell [ref=f4e400]:
              - link "" [ref=f4e401] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/20
              - link "" [ref=f4e403] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/20
              - link "" [ref=f4e405] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/20
          - row [ref=f4e407]:
            - cell "26" [ref=f4e408]
            - cell " sample_doc.txt 323c0d0e351cd9cc04f5b1a798837e38_1795454927.enc" [ref=f4e409]:
              - generic [ref=f4e410]: 
              - text: sample_doc.txt 323c0d0e351cd9cc04f5b1a798837e38_1795454927.enc
            - cell [ref=f4e411]:
              - code [ref=f4e412]: 8de86c3f45ba2011edb9...
            - cell "2026-11-24 00:28:47" [ref=f4e413]
            - cell [ref=f4e414]:
              - link "" [ref=f4e415] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/download/19
              - link "" [ref=f4e417] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/share/19
              - link "" [ref=f4e419] [cursor=pointer]:
                - /url: http://127.0.0.1:8000/filehandler/delete/19
  - contentinfo [ref=f4e421]:
    - generic [ref=f4e422]:
      - generic [ref=f4e423]: 
      - text: Pria Surabaya's Secure File Sharing © 2026 -- SECURE FILE SHARING SYSTEM | INFORMATION SECURITY AND ASSURANCE UNIVERSITAS SURABAYA
  - text:   
```

# Test source

```ts
  1  | // =============================================================================
  2  | // MODUL UJI 6: Penghapusan Berkas & Pembersihan Disk (File Deletion & CSRF)
  3  | // File       : tests/06_delete_file.spec.js
  4  | // Deskripsi  : Menguji alur penghapusan berkas, serta membuktikan celah keamanan
  5  | //              CSRF Arbitrary File Deletion akibat penggunaan HTTP GET tanpa proteksi.
  6  | // =============================================================================
  7  | 
  8  | const { test, expect } = require('@playwright/test');
  9  | const path = require('path');
  10 | const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');
  11 | 
  12 | test.describe('Fitur 6: Penghapusan Berkas & Pembersihan Disk', () => {
  13 | 
  14 |   test.beforeEach(async ({ page }) => {
  15 |     resetLoginAttempts();
  16 |     seedDefaultUsers();
  17 |     // Login dan upload berkas uji
  18 |     await page.goto('/auth/login');
  19 |     await page.fill('input[name="email"]', 'user@example.com');
  20 |     await page.fill('input[name="password"]', 'password123');
  21 |     await page.click('button[type="submit"]');
  22 |     await page.waitForURL(/.*dashboard/);
  23 | 
  24 |     await page.goto('/filehandler/upload');
  25 |     const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
  26 |     await page.setInputFiles('input[type="file"]', filePath);
  27 |     await page.click('button[type="submit"]');
  28 |     await page.waitForURL(/.*dashboard/);
  29 |   });
  30 | 
  31 |   // TC-DEL-01: Penghapusan Berkas Normal oleh Pemilik (PASSED)
  32 |   test('TC-DEL-01: Pemilik berkas berhasil menghapus berkas miliknya dari dashboard', async ({ page }) => {
  33 |     // 1. Terima dialog konfirmasi browser secara otomatis
  34 |     page.on('dialog', async (dialog) => {
  35 |       await dialog.accept();
  36 |     });
  37 | 
  38 |     // 2. Klik tombol Hapus pada baris berkas
  39 |     await page.locator('a[href*="/filehandler/delete/"]').first().click();
  40 | 
  41 |     // 3. Verifikasi: Berhasil kembali ke dashboard
  42 |     await expect(page).toHaveURL(/.*dashboard/);
  43 |   });
  44 | 
  45 |   // TC-DEL-02: Pengujian Keamanan - Proteksi CSRF pada Penghapusan Berkas (EXPECTED FAIL / VULNERABLE)
  46 |   test('TC-DEL-02 [SECURITY]: Aksi penghapusan berkas harus dilindungi dari serangan CSRF via HTTP GET', async ({ request, page }) => {
  47 |     // Skenario Keamanan OWASP:
  48 |     // Aksi penghapusan data krusial TIDAK BOLEH dilakukan menggunakan metode HTTP GET polos
  49 |     // tanpa token CSRF, karena penyerang dapat menipu browser korban dengan tag <img src="/delete/id">.
  50 | 
  51 |     // 1. Ambil URL tombol hapus dari antarmuka
  52 |     const deleteLink = await page.locator('a[href*="/filehandler/delete/"]').first().getAttribute('href');
  53 | 
  54 |     // 2. Eksekusi permintaan GET langsung tanpa menyertakan CSRF Token
  55 |     const response = await page.goto(deleteLink);
  56 | 
  57 |     // 3. Ekspektasi Keamanan: Sistem seharusnya MENOLAK aksi penghapusan via HTTP GET
  58 |     // (misalnya mengembalikan status 405 Method Not Allowed atau 403 Forbidden).
  59 |     // KONDISI AKTUAL (CELAH CSRF): Sistem langsung menghapus file dan memberikan status 200/Redirect!
> 60 |     expect(response.status()).toBe(405);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  61 |   });
  62 | 
  63 | });
  64 | 
```