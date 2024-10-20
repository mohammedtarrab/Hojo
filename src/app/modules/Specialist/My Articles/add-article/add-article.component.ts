import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import tinymce, { Editor } from 'tinymce/tinymce'; // Import TinyMCE
import 'tinymce/themes/silver/theme';
import 'tinymce/icons/default';
import 'tinymce/models/dom';
import { ActivatedRoute, Router } from '@angular/router';
import { MyArticleService } from '../my-articles.service';
import { EditorComponent } from '@tinymce/tinymce-angular';
@Component({
  selector: 'app-add-article',
  // template: ``,
  templateUrl: './add-article.component.html',
  styleUrls: ['./add-article.component.scss'],
})
export class AddArticleComponent implements OnInit {
  editor: Editor;
  init: EditorComponent['init'] = {
    selector: '#mytextarea',
    plugins: 'lists link image code',
    readonly: false,
    api_key: 'juu7l56ww1nsxb2ywlyik817ihlx8qr23pnubc0o5trzlahn',
    toolbar:
      'undo redo | styleselect | bold italic | alignleft aligncenter alignright | bullist numlist outdent indent | link image | code',
    // images_upload_url: '/upload',
    // images_upload_handler: this.example_image_upload_handler.bind(this), // Bind the handler to the component context
    setup: (editor) => {
      editor.on('change', () => {
        this.content = editor.getContent();
        this.articleForm.get('content')?.setValue(editor.getContent());
        this.articleForm.get('content')?.markAsTouched();
      });
    },
    ai_request: (request, respondWith) =>
      respondWith.string(() =>
        Promise.reject('See docs to implement AI Assistant')
      ),

    file_picker_callback: (callback, value, meta) => {
      if (meta['filetype'] === 'image') {
        const input = document.createElement('input');
        input.setAttribute('type', 'file');
        input.setAttribute('accept', 'image/*');
        input.onchange = () => {
          if (input.files && input.files.length > 0) {
            const file = input.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
              const target = e.target;
              if (target && typeof target.result === 'string') {
                callback(target.result, {
                  alt: file.name,
                });
              } else {
                console.error('Error: The file could not be read as a string.');
              }
            };
            reader.readAsDataURL(file);
          }
        };
        input.click();
      }
    },
  };
  htmlContentFromBackend: any | SafeHtml;
  articleForm: UntypedFormGroup;
  grantType: any[];
  public topicsOption: any[];
  tagsOption: any[];
  content: string = '';
  isLoading = false;
  articleId: any;
  editMode = false;
  load = false;
  loader = false;
  // public Editorinput: AngularEditorConfig = {
  //   editable: true,
  //   spellcheck: true,
  //   height: 'auto',
  //   minHeight: '5em',
  //   maxHeight: 'auto',
  //   width: 'auto',
  //   minWidth: '0',
  //   translate: 'no',
  //   enableToolbar: true,
  //   showToolbar: true,
  //   placeholder: 'Enter text here...',
  //   defaultParagraphSeparator: 'p',
  //   defaultFontName: 'Arial',
  //   uploadWithCredentials: false,
  //   sanitize: true,
  //   toolbarPosition: 'top',
  //   toolbarHiddenButtons: [['bold', 'italic'], ['fontSize']],
  // };
  constructor(
    private fb: FormBuilder,
    public sanitizer: DomSanitizer,
    private el: ElementRef,
    private service: MyArticleService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.articleForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      content: ['', [Validators.required]],
      grant_type: ['', [Validators.required]],
      topics: this.fb.array([
        this.fb.group({ name: ['', Validators.required] }),
      ]),
      tags: this.fb.array([
        this.fb.group({ name: ['', [Validators.required]] }),
      ]),
    });
  }
  ngOnInit(): void {
    console.log(this.getArrayControl('topics', 0));
    // this.buildTinyMce();
    this.articleId = this.route.snapshot.paramMap.get('id');
    if (this.articleId) {
      this.editMode = true;
      this.service.getArticleDetail(this.articleId).subscribe({
        next: (res) => {
          console.log(res.data);
          this.articleForm.patchValue({
            title: res.data.title,
            description: res.data.description,
            grant_type: 1,
            content: res.data.content,
          });
          // this.htmlContentFromBackend = this.sanitizer.bypassSecurityTrustHtml(
          //   res.data.content
          // );
          // console.log(this.htmlContentFromBackend);
          tinymce.get('mytextarea')?.setContent(res.data.content);

          this.articleForm.setControl(
            'topics',
            this.fb.array(
              res.data.topics.map((topic) =>
                this.fb.group({ name: topic.name })
              )
            )
          );
          this.articleForm.setControl(
            'tags',
            this.fb.array(
              res.data.tags.map((tag) => this.fb.group({ name: tag.name }))
            )
          );
        },
        error: () => {
          this.router.navigate(['specialist/add-article']);
        },
      });
    }
    this.buildTinyMce();
  }
  addTopics() {
    const newTopics = this.fb.group({ name: '' });
    this.topicsArray.push(newTopics);
  }
  addTags() {
    const newTags = this.fb.group({ name: [''] });
    this.tagsArray.push(newTags);
  }
  deleteTopics(index) {
    console.log(index);
    this.topicsArray.removeAt(index);
  }
  deleteTags(index) {
    this.tagsArray.removeAt(index);
  }
  get topicsArray(): UntypedFormArray {
    return this.articleForm.get('topics') as UntypedFormArray;
  }
  get tagsArray(): UntypedFormArray {
    return this.articleForm.get('tags') as UntypedFormArray;
  }
  getControl(control) {
    return this.articleForm.get(control);
  }
  getArrayGroup(array, index: number): UntypedFormGroup {
    return (this.articleForm.get(array) as UntypedFormArray).at(
      index
    ) as UntypedFormGroup;
  }

  getArrayControl(array, index: number): FormControl {
    return (this.getArrayGroup(array, index) as FormGroup).get(
      'name'
    ) as FormControl;
  }
  getGrantTypes() {
    this.isLoading = true;
    this.service.getGrantType().subscribe({
      next: (res) => {
        this.isLoading = false;
        this.grantType = res.data;
      },
      error: (error) => {
        this.isLoading = false;
      },
    });
  }
  getTopics() {
    if (this.topicsOption) return;
    else {
      this.loader = true;
      this.service.getTopics().subscribe({
        next: (res) => {
          this.loader = false;
          this.topicsOption = res.data;
        },
        error: (error) => {
          this.isLoading = false;
        },
      });
    }
  }
  getTags() {
    console.log(this.tagsOption);
    if (this.tagsOption) return;
    else {
      this.load = true;
      this.service.getTags().subscribe({
        next: (res) => {
          this.load = false;
          this.tagsOption = res.data;
        },
        error: (error) => {
          this.isLoading = false;
        },
      });
    }
  }
  public get Topics() {
    return;
  }
  public get Tags() {
    return;
  }
  backToMyArticle() {
    this.service.goToMyArticle();
  }
  publishedArticle() {
    if (this.articleId) {
      const updateArticle = this.articleForm.value;
      this.service
        .updateArticleDetail(this.articleId, updateArticle)
        .subscribe((res) => {
          this.router.navigate(['specialist/']);
        });
    } else {
      const articleContent = this.articleForm.value;
      this.service.publishArticle(articleContent).subscribe((res) => {
        this.service.goToArticleDetail(res.id);
      });
    }
  }
  buildTinyMce(): any {
    return tinymce.init({
      selector: 'mytextarea',
      plugins: 'lists link image code',
      readonly: false,
      api_key: 'juu7l56ww1nsxb2ywlyik817ihlx8qr23pnubc0o5trzlahn',
      toolbar:
        'undo redo | styleselect | bold italic | alignleft aligncenter alignright | bullist numlist outdent indent | link image | code',
      // images_upload_url: '/upload',
      // images_upload_handler: this.example_image_upload_handler.bind(this), // Bind the handler to the component context
      setup: (editor) => {
        editor.on('change', () => {
          // this.content = editor.getContent();
          this.articleForm.get('content')?.setValue(editor.getContent());
          this.articleForm.get('content')?.markAsTouched();
        });
      },
      ai_request: (request, respondWith) =>
        respondWith.string(() =>
          Promise.reject('See docs to implement AI Assistant')
        ),

      file_picker_callback: (callback, value, meta) => {
        if (meta['filetype'] === 'image') {
          const input = document.createElement('input');
          input.setAttribute('type', 'file');
          input.setAttribute('accept', 'image/*');
          input.onchange = () => {
            if (input.files && input.files.length > 0) {
              const file = input.files[0];
              const reader = new FileReader();
              reader.onload = (e) => {
                const target = e.target;
                if (target && typeof target.result === 'string') {
                  callback(target.result, {
                    alt: file.name,
                  });
                } else {
                  console.error(
                    'Error: The file could not be read as a string.'
                  );
                }
              };
              reader.readAsDataURL(file);
            }
          };
          input.click();
        }
      },
    });
  }
  //   example_image_upload_handler:any = (blobInfo, progress) => new Promise((resolve, reject) => {
  //   const xhr = new XMLHttpRequest();
  //   xhr.withCredentials = false;
  //   xhr.open('POST', 'postAcceptor.php');

  //   xhr.upload.onprogress = (e) => {
  //     progress(e.loaded / e.total * 100);
  //   };

  //   xhr.onload = () => {
  //     if (xhr.status === 403) {
  //       reject({ message: 'HTTP Error: ' + xhr.status, remove: true });
  //       return;
  //     }

  //     if (xhr.status < 200 || xhr.status >= 300) {
  //       reject('HTTP Error: ' + xhr.status);
  //       return;
  //     }

  //     const json = JSON.parse(xhr.responseText);

  //     if (!json || typeof json.location != 'string') {
  //       reject('Invalid JSON: ' + xhr.responseText);
  //       return;
  //     }

  //     resolve(json.location);
  //   };

  //   xhr.onerror = () => {
  //     reject('Image upload failed due to a XHR Transport error. Code: ' + xhr.status);
  //   };

  //   const formData = new FormData();
  //   formData.append('file', blobInfo.blob(), blobInfo.filename());

  //   xhr.send(formData);
  // });

  // private uploadImageHandler(
  //   blobInfo: { blob: () => Blob; filename: () => string; },
  //   success: (url: string) => void,
  //   failure: (error: string) => void,
  //   progress: (percent: number) => void // This parameter should be included
  //   Meta: { [key: string]: any } // Added parameter for additional metadata
  // ) {
  //   const xhr = new XMLHttpRequest();
  //   xhr.withCredentials = false;
  //   xhr.open('POST', '/upload'); // Set your upload URL here

  //   xhr.onload = () => {
  //     const json = JSON.parse(xhr.responseText);
  //     if (xhr.status < 200 || xhr.status >= 300) {
  //       return failure('HTTP Error: ' + xhr.status);
  //     }
  //     if (!json || typeof json.location !== 'string') {
  //       return failure('Invalid JSON: ' + xhr.responseText);
  //     }
  //     success(json.location);
  //   };

  //   // Track upload progress
  //   xhr.upload.onprogress = (e) => {
  //     if (e.lengthComputable) {
  //       progress(Math.round((e.loaded / e.total) * 100)); // Notify progress
  //     }
  //   };

  //   const formData = new FormData();
  //   formData.append('file', blobInfo.blob(), blobInfo.filename());
  //   xhr.send(formData);
  // }
}
