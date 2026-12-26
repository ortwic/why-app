import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { FirebaseApp } from '@angular/fire/app';
import { Analytics } from '@angular/fire/analytics';
import { of } from 'rxjs';

import { firebaseProviders } from '../../../tests/test.config';
import { BlogPostComponent } from './blog-post.component';
import { BlogService } from '../../services/content/blog.service';

const params = {
  id: '0'
};

describe('BlogPostComponent', () => {
  let component: BlogPostComponent;
  let fixture: ComponentFixture<BlogPostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [...firebaseProviders(), BlogPostComponent],
      providers: [
        { provide: Analytics, useValue: { app: { options: {} } } },
        { 
          provide: ActivatedRoute, 
          useValue: { 
            params: of(params),
            snapshot: { params }
          } 
        },
        {
          provide: BlogService,
          useValue: { 
            getBlogPost() {
              return of({ title: '' });
            }
          }
        }
      ]
    })
    .compileComponents();
    TestBed.inject(FirebaseApp);
    
    fixture = TestBed.createComponent(BlogPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
